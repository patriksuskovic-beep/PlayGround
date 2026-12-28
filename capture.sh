#!/usr/bin/env bash
# Capture desktop and mobile screenshots of the deployed app for validation.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo "[capture] CAPTURE_URL and CAPTURE_DIR must both be set." >&2
  exit 1
fi

timed() {
  if [[ "$#" -gt 3 ]]; then
    echo "[capture] \$ $1 ${2:-} ..." >&2
  else
    echo "[capture] \$ $*" >&2
  fi
  /usr/bin/time -p "$@"
}

# Capture evidence must stay outside the project source tree.
OUTSIDE="$(realpath -m "$CAPTURE_DIR")"
PROJECT_REAL="$(realpath -m "$SCRIPT_DIR")"
if [[ "$OUTSIDE" == "$PROJECT_REAL" || "$OUTSIDE" == "$PROJECT_REAL/"* ]]; then
  echo "[capture] CAPTURE_DIR must be outside the project directory: $CAPTURE_DIR" >&2
  exit 1
fi

timed mkdir -p "$OUTSIDE"

timed node --input-type=module -e '
import { createRequire } from "node:module";
import { readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const started = Date.now();
const log = (...args) => console.log(`[capture +${((Date.now() - started) / 1000).toFixed(2)}s]`, ...args);
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const classify = (message, code) => Object.assign(new Error(message), { exitCode: code });
const transient = (message) => classify(message, 75);
const defect = (message) => classify(message, 1);
const firstLine = (error) => String(error && error.message ? error.message : error).split("\n")[0];

const url = process.env.CAPTURE_URL;
const output = process.env.CAPTURE_DIR;
if (!url || !output) {
  console.error("[capture] CAPTURE_URL and CAPTURE_DIR must both be set.");
  process.exit(1);
}
let pageUrl;
try { pageUrl = new URL(url); } catch { console.error(`[capture] Invalid CAPTURE_URL: ${url}`); process.exit(1); }
if (!/^https?:$/.test(pageUrl.protocol)) {
  console.error(`[capture] CAPTURE_URL must be http(s): ${url}`);
  process.exit(1);
}
const origin = pageUrl.origin;

mkdirSync(output, { recursive: true });

const runtime = process.env.OMGITHUB_PLAYWRIGHT_ROOT || join(homedir(), ".local/share/omgithub-playwright");
const requireRuntime = createRequire(join(runtime, "package.json"));
let chromium;
try {
  ({ chromium } = requireRuntime("playwright"));
} catch (error) {
  console.error(`[capture] Playwright is unavailable: ${firstLine(error)}`);
  process.exit(75);
}
try {
  const captures = requireRuntime(join(runtime, "wip-screenshots.cjs"));
  if (captures && typeof captures.instrument === "function") captures.instrument({ chromium });
} catch (error) {
  log(`screenshot instrumentation unavailable: ${firstLine(error)}`);
}

let config = { browser: { launchOptions: {} } };
try {
  const configPath = join(runtime, process.platform === "darwin" ? "metal.json" : "linux.json");
  config = JSON.parse(readFileSync(configPath, "utf8"));
} catch (error) {
  log(`browser config fallback: ${firstLine(error)}`);
}
if (process.platform === "linux" && !process.env.DISPLAY) {
  try { process.env.DISPLAY = ":" + readFileSync(join(runtime, "display"), "utf8").trim(); } catch {}
}
const launchOptions = { ...(config.browser && config.browser.launchOptions ? config.browser.launchOptions : {}), timeout: 30000 };
if (process.platform === "linux" && !process.env.DISPLAY) {
  launchOptions.headless = true;
  launchOptions.args = ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
}

const maxAttempts = Math.max(1, Number(process.env.CAPTURE_NAV_ATTEMPTS || 4));
let browser;

async function captureView(name, width, height) {
  let lastError = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    let context;
    try {
      context = await browser.newContext({
        viewport: { width, height },
        deviceScaleFactor: 1,
        isMobile: name === "mobile",
        hasTouch: name === "mobile",
      });
    } catch (error) {
      lastError = transient(`could not create ${name} browser context: ${firstLine(error)}`);
    }
    if (!context) {
      log(`${name}: ${lastError.message}${attempt < maxAttempts ? " (retrying)" : ""}`);
      if (attempt < maxAttempts) { await delay(2000 * attempt); continue; }
      throw lastError;
    }

    const page = await context.newPage().catch(() => null);
    if (!page) {
      await context.close().catch(() => {});
      lastError = transient(`could not open ${name} page`);
      log(`${name}: ${lastError.message}${attempt < maxAttempts ? " (retrying)" : ""}`);
      if (attempt < maxAttempts) { await delay(2000 * attempt); continue; }
      throw lastError;
    }
    page.setDefaultTimeout(30000);

    const pageErrors = [];
    const badResponses = [];
    const failedRequests = [];
    page.on("pageerror", (error) => pageErrors.push(firstLine(error)));
    page.on("response", (response) => {
      try {
        if (response.status() >= 400 && new URL(response.url()).origin === origin) {
          badResponses.push(`HTTP ${response.status()}: ${response.url()}`);
        }
      } catch {}
    });
    page.on("requestfailed", (request) => {
      try {
        if (new URL(request.url()).origin === origin) {
          const reason = (request.failure() && request.failure().errorText) || "request failed";
          if (reason !== "net::ERR_ABORTED") failedRequests.push(`${reason}: ${request.url()}`);
        }
      } catch {}
    });

    const closeContext = async () => { await context.close().catch(() => {}); };

    // 1. Open the exact CAPTURE_URL. Network/HTTP preview failures are transient.
    let response;
    const navStart = Date.now();
    try {
      log(`${name} attempt ${attempt}/${maxAttempts}: opening ${url}`);
      response = await page.goto(url, { waitUntil: "load", timeout: 45000 });
    } catch (error) {
      await closeContext();
      const message = firstLine(error);
      lastError = transient(`navigation failed for ${name}: ${message}`);
      log(`${name}: ${lastError.message} (${Date.now() - navStart} ms)`);
      if (attempt < maxAttempts) { await delay(2000 * attempt); continue; }
      throw lastError;
    }
    const status = response ? response.status() : 0;
    log(`${name}: navigation response HTTP ${status} in ${Date.now() - navStart} ms`);
    if (!response || status < 200 || status >= 300) {
      await closeContext();
      const permanentClientError = status >= 300 && status < 500 && status !== 404 && status !== 408 && status !== 429;
      lastError = permanentClientError
        ? defect(`HTTP ${status} loading ${url}`)
        : transient(`HTTP ${status || "no response"} loading ${url}`);
      log(`${name}: ${lastError.message}`);
      if (permanentClientError) throw lastError;
      if (attempt < maxAttempts) { await delay(2000 * attempt); continue; }
      throw lastError;
    }

    // 2. Wait for rendered content: document ready, fonts loaded, loading overlay gone.
    const readyStart = Date.now();
    try {
      await page.locator("body").waitFor({ state: "visible", timeout: 15000 });
      await page.waitForFunction(
        () => document.readyState === "complete" && document.fonts.status === "loaded",
        null,
        { timeout: 20000 }
      );
      const hasLoading = await page.locator("#loading").count();
      if (hasLoading > 0) {
        await page.waitForFunction(
          () => {
            const el = document.getElementById("loading");
            if (!el) return true;
            if (el.classList.contains("done") || el.classList.contains("hidden")) return true;
            const style = getComputedStyle(el);
            return style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0;
          },
          null,
          { timeout: 45000 }
        );
      }
      // Allow the first rendered frames to settle before taking the screenshot.
      await page.waitForTimeout(2000);
      log(`${name}: rendered content ready in ${Date.now() - readyStart} ms (title: ${await page.title()})`);
    } catch (error) {
      await closeContext();
      lastError = pageErrors.length
        ? defect(`page error while rendering ${name}: ${pageErrors[0]}`)
        : defect(`rendered content did not appear for ${name}: ${firstLine(error)}`);
      log(`${name}: ${lastError.message}`);
      throw lastError;
    }

    // 3. Script / rendering defects observed on the loaded page.
    if (pageErrors.length) {
      await closeContext();
      lastError = defect(`page error while rendering ${name}: ${pageErrors[0]}`);
      log(`${name}: ${lastError.message}`);
      throw lastError;
    }
    if (badResponses.length) {
      await closeContext();
      lastError = defect(`failed resource while rendering ${name}: ${badResponses[0]}`);
      log(`${name}: ${lastError.message}`);
      throw lastError;
    }
    if (failedRequests.length) {
      await closeContext();
      lastError = transient(`network request failed while rendering ${name}: ${failedRequests[0]}`);
      log(`${name}: ${lastError.message}${attempt < maxAttempts ? " (retrying)" : ""}`);
      if (attempt < maxAttempts) { await delay(2000 * attempt); continue; }
      throw lastError;
    }

    // 4. Capture final-<name>.png inside CAPTURE_DIR.
    const file = join(output, `final-${name}.png`);
    const shotStart = Date.now();
    try {
      await page.screenshot({ path: file, type: "png", fullPage: false, timeout: 30000 });
    } catch (error) {
      await closeContext();
      lastError = transient(`screenshot failed for ${name}: ${firstLine(error)}`);
      log(`${name}: ${lastError.message}`);
      if (attempt < maxAttempts) { await delay(1500 * attempt); continue; }
      throw lastError;
    }
    let bytes;
    try {
      bytes = readFileSync(file);
    } catch (error) {
      await closeContext();
      lastError = defect(`screenshot file missing for ${name}: ${firstLine(error)}`);
      log(`${name}: ${lastError.message}`);
      throw lastError;
    }
    const isPng = bytes.length >= 24 && bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
    if (!isPng) {
      await closeContext();
      lastError = defect(`screenshot for ${name} is not a valid PNG file`);
      log(`${name}: ${lastError.message}`);
      throw lastError;
    }
    log(`${name}: saved ${file} (${bytes.length} bytes) in ${Date.now() - shotStart} ms`);
    await closeContext();
    return;
  }
  throw lastError || transient(`could not capture ${name}`);
}

try {
  log(`launching browser (${launchOptions.headless ? "headless" : "headed"})`);
  const launchStart = Date.now();
  browser = await chromium.launch(launchOptions).catch((error) => { throw transient(`browser launch failed: ${firstLine(error)}`); });
  log(`browser launched in ${Date.now() - launchStart} ms`);
  await captureView("desktop", 1440, 900);
  await captureView("mobile", 390, 844);
  log("desktop and mobile captures complete");
} catch (error) {
  const code = error && error.exitCode ? error.exitCode : 1;
  console.error(`[capture] FAILED (exit ${code}): ${firstLine(error)}`);
  process.exitCode = code;
} finally {
  if (browser) {
    await browser.close().catch((error) => {
      console.error(`[capture] browser close failed: ${firstLine(error)}`);
      if (!process.exitCode) process.exitCode = 75;
    });
  }
  log(`finished in ${((Date.now() - started) / 1000).toFixed(2)}s with exit ${process.exitCode || 0}`);
}
'