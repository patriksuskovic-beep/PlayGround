#!/usr/bin/env bash
# Build Cluck & Dash into ./dist, declare the static deployment output and
# serve it in the foreground on $PORT (default 3000).
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="${PROJECT_DIR:-$SCRIPT_DIR}"
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
PORT="${PORT:-3000}"

if ! [[ "$PORT" =~ ^[0-9]+$ ]] || (( PORT < 1 || PORT > 65535 )); then
  echo "start.sh: invalid PORT: $PORT" >&2
  exit 1
fi

cd "$PROJECT_DIR"
PROJECT_DIR="$(pwd)"
DIST_DIR="$PROJECT_DIR/dist"
echo "[timing] chdir: $PROJECT_DIR"

if [[ ! -f "$PROJECT_DIR/index.html" ]]; then
  echo "start.sh: index.html is missing from $PROJECT_DIR" >&2
  exit 1
fi

# ---------------------------------------------------------------------------
# Dependencies (only when a package manifest is present; this project is a
# dependency-free static game, so normally there is nothing to install).
# ---------------------------------------------------------------------------
if [[ -f "$PROJECT_DIR/package.json" ]]; then
  if [[ ! -d "$PROJECT_DIR/node_modules" ]]; then
    if [[ -f "$PROJECT_DIR/package-lock.json" ]]; then
      /usr/bin/time -f '[timing] npm ci: %es' npm ci --no-audit --no-fund --prefix "$PROJECT_DIR"
    else
      /usr/bin/time -f '[timing] npm install: %es' npm install --no-audit --no-fund --prefix "$PROJECT_DIR"
    fi
  fi
fi

# ---------------------------------------------------------------------------
# Build: assemble a clean, self-contained static bundle in $PROJECT_DIR/dist.
# Keep build output inside PROJECT_DIR so the controller can publish it.
# ---------------------------------------------------------------------------
/usr/bin/time -f '[timing] clean dist: %es' rm -rf "$DIST_DIR"
/usr/bin/time -f '[timing] mkdir dist: %es' mkdir -p "$DIST_DIR/assets/fonts"
/usr/bin/time -f '[timing] copy app files: %es' cp -f "$PROJECT_DIR/index.html" "$PROJECT_DIR/styles.css" "$PROJECT_DIR/game.js" "$DIST_DIR/"
/usr/bin/time -f '[timing] copy font assets: %es' cp -f "$PROJECT_DIR/assets/fonts/"*.woff2 "$DIST_DIR/assets/fonts/"

if [[ -f "$PROJECT_DIR/package.json" ]] && node -e 'const p=require(process.argv[1]);process.exit(p.scripts&&p.scripts.build?0:1)' "$PROJECT_DIR/package.json"; then
  /usr/bin/time -f '[timing] npm run build: %es' npm run build --prefix "$PROJECT_DIR"
else
  echo "[timing] build: static copy completed (no package build step required)"
fi

test -f "$DIST_DIR/index.html" || { echo "start.sh: built index.html is missing" >&2; exit 1; }
test -s "$DIST_DIR/styles.css" || { echo "start.sh: built styles.css is missing" >&2; exit 1; }
test -s "$DIST_DIR/game.js" || { echo "start.sh: built game.js is missing" >&2; exit 1; }
test -s "$DIST_DIR/assets/fonts/lilita-one-latin.woff2" || { echo "start.sh: built font asset is missing" >&2; exit 1; }
test -s "$DIST_DIR/assets/fonts/outfit-latin.woff2" || { echo "start.sh: built font asset is missing" >&2; exit 1; }
echo "[timing] verify: checked built static bundle contents"

# ---------------------------------------------------------------------------
# Publish worker metadata: where the built static output lives.
# ---------------------------------------------------------------------------
/usr/bin/time -f '[timing] mkdir metadata dir: %es' mkdir -p "$OPENCODE_WEB_DIR"
/usr/bin/time -f '[timing] write deployment-output.json: %es' node -e '
const fs = require("node:fs");
const path = require("node:path");
const [project, directory, target] = process.argv.slice(1);
const payload = JSON.stringify({ project, directory }, null, 0);
const temp = path.join(path.dirname(target), `.deployment-output.${process.pid}.tmp`);
fs.writeFileSync(temp, payload);
fs.renameSync(temp, target);
' "$PROJECT_DIR" "$DIST_DIR" "$OPENCODE_WEB_DIR/deployment-output.json"
echo "[timing] metadata: wrote $OPENCODE_WEB_DIR/deployment-output.json -> $DIST_DIR"

# ---------------------------------------------------------------------------
# Serve $DIST_DIR in the foreground on 0.0.0.0:$PORT.
# ---------------------------------------------------------------------------
SERVER_JS="$(cat <<'NODE'
'use strict';
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const root = path.resolve(process.env.DIST_DIR || 'dist');
const port = Number(process.env.PORT || 3000);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8'
};

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    send(res, 405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' }, 'Method Not Allowed');
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    send(res, 400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Bad Request');
    return;
  }
  if (pathname.includes('\0')) {
    send(res, 400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Bad Request');
    return;
  }
  let file = path.resolve(root, '.' + pathname);
  if (file !== root && !file.startsWith(root + path.sep)) {
    send(res, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Not Found');
    return;
  }
  try {
    if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    const data = fs.readFileSync(file);
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': data.length,
      'Cache-Control': 'no-cache'
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    send(res, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Not Found');
  }
});

server.on('error', (error) => {
  console.error(`start.sh: static server error: ${error.message}`);
  process.exit(1);
});

server.listen(port, '0.0.0.0', () => {
  console.log(`start.sh: serving ${root} on http://0.0.0.0:${port}`);
});
NODE
)"

echo "[timing] serve: starting foreground static server for $DIST_DIR on port $PORT"
DIST_DIR="$DIST_DIR" PORT="$PORT" exec node -e "$SERVER_JS"
