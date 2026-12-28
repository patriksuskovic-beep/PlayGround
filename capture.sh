#!/usr/bin/env bash
# Capture the deployed app in desktop and mobile viewports.
#   CAPTURE_URL - exact URL to open
#   CAPTURE_DIR - directory that receives final-desktop.png and final-mobile.png
# Exit codes: 0 success, 75 temporary navigation/browser infrastructure failure,
#             1 script or rendering defect.
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="${PROJECT_DIR:-$SCRIPT_DIR}"

if [[ -z "${CAPTURE_URL:-}" ]]; then
  echo "capture.sh: CAPTURE_URL is required." >&2
  exit 1
fi
if [[ -z "${CAPTURE_DIR:-}" ]]; then
  echo "capture.sh: CAPTURE_DIR is required." >&2
  exit 1
fi
case "$CAPTURE_URL" in
  http://*|https://*) ;;
  *) echo "capture.sh: CAPTURE_URL must be an http(s) URL (got: $CAPTURE_URL)" >&2; exit 1 ;;
esac

PLAYWRIGHT_RUNTIME_DIR="${PLAYWRIGHT_RUNTIME_DIR:-$HOME/.local/share/omgithub-playwright}"
if [[ ! -d "$PLAYWRIGHT_RUNTIME_DIR/node_modules/playwright" ]]; then
  echo "capture.sh: Playwright is not installed at $PLAYWRIGHT_RUNTIME_DIR" >&2
  exit 1
fi
if ! command -v node >/dev/null 2>&1; then
  echo "capture.sh: node is not available on PATH" >&2
  exit 1
fi

# Capture evidence lives outside the project source tree.
/usr/bin/time -f '[timing] mkdir capture dir: %es' mkdir -p "$CAPTURE_DIR"
CAPTURE_DIR="$(cd -- "$CAPTURE_DIR" && pwd)"
echo "[timing] prepare-capture-dir: $CAPTURE_DIR"

# Never leave stale screenshots that could be mistaken for a fresh capture.
/usr/bin/time -f '[timing] clear stale screenshots: %es' rm -f "$CAPTURE_DIR/final-desktop.png" "$CAPTURE_DIR/final-mobile.png"

export CAPTURE_URL CAPTURE_DIR PLAYWRIGHT_RUNTIME_DIR PROJECT_DIR

echo "[timing] capture: starting browser run for $CAPTURE_URL"
/usr/bin/time -f '[timing] browser capture run: %es' node - <<'NODE'
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

const url = process.env.CAPTURE_URL;
const outDir = process.env.CAPTURE_DIR;
const runtimeDir = process.env.PLAYWRIGHT_RUNTIME_DIR;

const VIEWS = [
  { name: 'desktop', viewport: { width: 1440, height: 900 }, mobile: false },
  { name: 'mobile', viewport: { width: 390, height: 844 }, mobile: true }
];

let lastStepAt = Date.now();
function logStep(label) {
  const now = Date.now();
  console.error(`[timing] ${label}: ${now - lastStepAt} ms`);
  lastStepAt = now;
}
function failure(exitCode, message) {
  const error = new Error(message);
  error.exitCode = exitCode;
  return error;
}
const transient = (message) => failure(75, message);
const defect = (message) => failure(1, message);

async function captureView(browser, view, origin) {
  const outFile = path.join(outDir, `final-${view.name}.png`);
  const failures = [];
  let context = null;
  let page = null;
  const stepStart = Date.now();

  try {
    try {
      context = await browser.newContext({
        viewport: view.viewport,
        deviceScaleFactor: 1,
        isMobile: view.mobile,
        hasTouch: view.mobile,
        locale: 'en-US'
      });
      page = await context.newPage();
    } catch (error) {
      throw transient(`${view.name}: could not create browser page (${error.message})`);
    }
    page.setDefaultTimeout(30000);

    page.on('pageerror', (error) => { failures.push(`pageerror: ${error.message}`); });
    page.on('response', (response) => {
      try {
        if (response.status() >= 400 && new URL(response.url()).origin === origin) {
          failures.push(`HTTP ${response.status()}: ${response.url()}`);
        }
      } catch { /* ignore malformed URLs */ }
    });

    // 1. Open the exact URL.
    let response;
    try {
      response = await page.goto(url, { waitUntil: 'load', timeout: 45000 });
    } catch (error) {
      throw transient(`${view.name}: navigation to ${url} failed (${error.message.split('\n')[0]})`);
    }
    if (!response) throw transient(`${view.name}: no response from ${url}`);
    const status = response.status();
    if (!response.ok()) {
      const message = `${view.name}: HTTP ${status} loading ${url}`;
      throw (status === 408 || status === 429 || status >= 500) ? transient(message) : defect(message);
    }
    logStep(`${view.name}: navigate HTTP ${status}`);

    // 2. Wait for the app shell, fonts and start screen to be rendered.
    let stage = 'document ready';
    try {
      await page.waitForFunction(
        () => document.readyState === 'complete' && document.fonts && document.fonts.status === 'loaded',
        null,
        { timeout: 20000 }
      );
      stage = 'app shell';
      await page.locator('#app').waitFor({ state: 'visible', timeout: 15000 });
      stage = 'start screen';
      await page.locator('#start-btn').waitFor({ state: 'visible', timeout: 15000 });
      stage = 'start artwork';
      await page.locator('#start-screen .hero-title').waitFor({ state: 'visible', timeout: 15000 });
    } catch (error) {
      throw defect(`${view.name}: ${stage} did not render (${error.message.split('\n')[0]})`);
    }
    logStep(`${view.name}: shell and fonts rendered`);

    // 3. Let finite entrance animations settle (infinite decorative loops are fine).
    try {
      await page.waitForFunction(() => {
        if (!document.getAnimations) return true;
        return document.getAnimations().every((animation) => {
          if (animation.playState !== 'running') return true;
          const timing = animation.effect && animation.effect.getComputedTiming
            ? animation.effect.getComputedTiming() : null;
          return !timing || timing.iterations === Infinity;
        });
      }, null, { timeout: 8000, polling: 100 });
      logStep(`${view.name}: entrance settled`);
    } catch {
      // Slow software rendering can delay CSS animations; bounded wait only.
      logStep(`${view.name}: entrance settle timed out (continuing)`);
    }

    // 4. Confirm the live canvas actually painted a frame (not a blank canvas).
    try {
      await page.waitForFunction(() => new Promise((resolve) => {
        const canvas = document.querySelector('#game');
        if (!canvas) return resolve(false);
        let frames = 0;
        const tick = () => {
          frames += 1;
          if (frames >= 3 && canvas.width > 0 && canvas.height > 0) {
            try {
              const ctx = canvas.getContext('2d');
              if (ctx) {
                const cx = Math.floor(canvas.width / 2);
                const cy = Math.floor(canvas.height / 2);
                const pixel = ctx.getImageData(cx, cy, 1, 1).data;
                if (pixel[3] > 0 && (pixel[0] + pixel[1] + pixel[2]) > 0) return resolve(true);
              }
            } catch { /* treat readback failure as not painted yet */ }
          }
          if (frames > 300) return resolve(false);
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }), null, { timeout: 25000 });
    } catch (error) {
      throw defect(`${view.name}: game canvas did not render (${error.message.split('\n')[0]})`);
    }
    logStep(`${view.name}: canvas painted`);

    // Give particles and shadows a moment to settle before the screenshot.
    await page.waitForTimeout(350);

    if (failures.length) {
      throw defect(`${view.name}: page reported errors: ${[...new Set(failures)].join('; ')}`);
    }

    // 5. Capture the final PNG.
    try {
      await page.screenshot({ path: outFile, type: 'png', timeout: 30000, animations: 'disabled' });
    } catch (error) {
      const message = `${view.name}: screenshot failed (${error.message.split('\n')[0]})`;
      if (error.name === 'TimeoutError' || !browser.isConnected()) throw transient(message);
      throw defect(message);
    }
    let bytes;
    try { bytes = fs.readFileSync(outFile); } catch (error) { throw defect(`${view.name}: screenshot file missing (${error.message})`); }
    if (bytes.length < 24 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
      throw defect(`${view.name}: screenshot is not a valid PNG: ${outFile}`);
    }
    logStep(`${view.name}: screenshot saved (${bytes.length} bytes, started ${Date.now() - stepStart} ms ago)`);
    console.error(`Captured ${view.name} view ${view.viewport.width}x${view.viewport.height}: ${outFile}`);
  } finally {
    if (page) await page.close().catch(() => {});
    if (context) await context.close().catch(() => {});
  }
}

(async () => {
  let browser = null;
  try {
    let chromium;
    try {
      const runtimeRequire = createRequire(path.join(runtimeDir, 'package.json'));
      ({ chromium } = runtimeRequire('playwright'));
    } catch (error) {
      throw defect(`Playwright could not be loaded from ${runtimeDir} (${error.message})`);
    }

    try {
      browser = await chromium.launch({ headless: true, timeout: 30000 });
    } catch (error) {
      throw transient(`Browser launch failed (${error.message.split('\n')[0]})`);
    }
    logStep('launch browser');

    const origin = new URL(url).origin;
    for (const view of VIEWS) await captureView(browser, view, origin);
  } catch (error) {
    console.error(`capture.sh: ${error.message || error}`);
    process.exitCode = error && Number.isInteger(error.exitCode) ? error.exitCode : 1;
  } finally {
    if (browser) {
      const closeStart = Date.now();
      try { await browser.close(); }
      catch (error) {
        console.error(`Browser close failed: ${error.message}`);
        if (!process.exitCode) process.exitCode = 75;
      }
      console.error(`[timing] close browser: ${Date.now() - closeStart} ms`);
    }
  }
})();
NODE
