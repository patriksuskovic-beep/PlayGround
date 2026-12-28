#!/usr/bin/env bash
# Install (if needed), build the production bundle, and serve it in the foreground.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="${PROJECT_DIR:-$SCRIPT_DIR}"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
BUILT_DIR="$PROJECT_DIR/dist"
WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"

timed() {
  if [[ "$#" -gt 3 ]]; then
    echo "[start] \$ $1 ${2:-} ..." >&2
  else
    echo "[start] \$ $*" >&2
  fi
  /usr/bin/time -p "$@"
}

# Install dependencies only when missing or when the lockfile is newer than node_modules.
if [[ ! -f "$PROJECT_DIR/node_modules/vite/bin/vite.js" ]] ||
   [[ -f "$PROJECT_DIR/package-lock.json" && "$PROJECT_DIR/package-lock.json" -nt "$PROJECT_DIR/node_modules/.package-lock.json" ]]; then
  if [[ -f "$PROJECT_DIR/package-lock.json" ]]; then
    timed npm ci --no-audit --no-fund
  else
    timed npm install --no-audit --no-fund
  fi
fi

# Build the production static bundle under PROJECT_DIR/dist.
timed npm run build

if [[ ! -f "$BUILT_DIR/index.html" ]]; then
  echo "[start] build did not produce $BUILT_DIR/index.html" >&2
  exit 1
fi

# Publish the static output location for the controller (worker metadata only).
timed mkdir -p "$WEB_DIR"
echo "[start] \$ write $WEB_DIR/deployment-output.json" >&2
/usr/bin/time -p printf '{"project":"%s","directory":"%s"}\n' "$PROJECT_DIR" "$BUILT_DIR" > "$WEB_DIR/deployment-output.json"

# Serve the built bundle in the foreground on PORT (default 3000).
echo "[start] serving $BUILT_DIR on http://0.0.0.0:$PORT" >&2
timed node -e '
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(process.argv[1]);
const port = Number(process.argv[2] || 3000);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".wasm": "application/wasm",
  ".glb": "model/gltf-binary",
  ".txt": "text/plain; charset=utf-8"
};

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method not allowed");
    return;
  }
  let file;
  let stat;
  try {
    const url = new URL(req.url, "http://localhost");
    let rel = decodeURIComponent(url.pathname);
    if (rel.endsWith("/")) rel += "index.html";
    file = path.resolve(root, "." + rel);
    if (file !== root && !file.startsWith(root + path.sep)) {
      res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }
    try { stat = fs.statSync(file); } catch { stat = null; }
    if (stat && stat.isDirectory()) {
      file = path.join(file, "index.html");
      try { stat = fs.statSync(file); } catch { stat = null; }
    }
  } catch {
    stat = null;
  }
  if (!stat || !stat.isFile()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }
  res.writeHead(200, {
    "Content-Type": mime[path.extname(file).toLowerCase()] || "application/octet-stream",
    "Content-Length": stat.size,
    "Cache-Control": "no-cache"
  });
  if (req.method === "HEAD") { res.end(); return; }
  fs.createReadStream(file).on("error", () => { try { res.destroy(); } catch {} }).pipe(res);
});

server.on("error", (err) => {
  console.error("[start] server error:", err.message);
  process.exit(1);
});
server.listen(port, "0.0.0.0", () => {
  console.log("[start] static server ready on 0.0.0.0:" + port);
});
for (const sig of ["SIGTERM", "SIGINT", "SIGHUP"]) {
  process.on(sig, () => { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 2000).unref(); });
}
' "$BUILT_DIR" "$PORT"
