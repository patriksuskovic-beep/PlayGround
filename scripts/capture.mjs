// Capture the live desktop and mobile views of the exact CAPTURE_URL.
// Uses the worker's preinstalled Playwright runtime so the project stays dependency-free.
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const url = process.env.CAPTURE_URL
const output = process.env.CAPTURE_DIR
if (!url || !output) {
  console.error('Set CAPTURE_URL and CAPTURE_DIR.')
  process.exit(1)
}
mkdirSync(output, { recursive: true })

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const requireFromRuntime = createRequire(join(runtime, 'package.json'))
const { chromium } = requireFromRuntime('playwright')
const configPath = join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json')
const config = existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : { browser: {} }
if (process.platform === 'linux') {
  process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
}

const transientCodes = new Set([408, 429, 500, 502, 503, 504])
const transient = error => Object.assign(error, { exitCode: 75 })
const fail = (message, exitCode = 1) => Object.assign(new Error(message), { exitCode })

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

async function startForCapture(page) {
  if (process.env.CAPTURE_AUTO_START === 'false') return { clicked: false, reason: 'disabled' }
  const selector = process.env.CAPTURE_START_SELECTOR || ''
  const candidate = selector
    ? page.locator(selector)
    : page.locator('button, input[type="button"], input[type="submit"], [role="button"]')
  const deadline = Date.now() + 10000
  do {
    const matches = []
    for (const control of await candidate.all()) {
      if (!await control.isVisible() || !await control.isEnabled()) continue
      const eligible = await control.evaluate((element, explicit) => {
        if (element.closest('a[href], form') || element.getAttribute('aria-disabled') === 'true') return false
        if (explicit) return true
        const label = element.getAttribute('aria-label') || element.value || element.textContent || ''
        return /^(?:start|play)(?:\s+(?:game|now))?$/i.test(label.trim())
      }, Boolean(selector))
      if (eligible) matches.push(control)
    }
    if (matches.length > 1) return { clicked: false, reason: 'ambiguous' }
    if (matches.length === 1) {
      // The campaign map can block the first paint briefly under software rendering;
      // wait for the control to become actionable instead of failing a short trial click.
      await matches[0].click({ timeout: 20000, noWaitAfter: true })
      return { clicked: true }
    }
    if (Date.now() >= deadline) break
    await sleep(100)
  } while (Date.now() <= deadline)
  return { clicked: false, reason: 'not-found' }
}

let browser
let exitCode = 0
try {
  browser = await chromium.launch({ ...config.browser?.launchOptions, timeout: 30000 }).catch(error => {
    throw transient(error)
  })

  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height } }).catch(error => {
      throw transient(error)
    })
    page.setDefaultTimeout(30000)
    const failures = []
    page.on('pageerror', error => {
      console.error(`[${name}] page error: ${error.message}`)
      failures.push(`page error: ${error.message}`)
    })
    page.on('response', response => {
      if (response.status() < 400 || new URL(response.url()).origin !== new URL(url).origin) return
      const message = `HTTP ${response.status()}: ${response.url()}`
      console.error(`[${name}] ${message}`)
      failures.push({ message, status: response.status() })
    })

    const response = await page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch(error => {
      throw transient(error)
    })
    if (!response) throw fail(`No response loading ${url}`)
    if (!response.ok()) {
      const exitCode = transientCodes.has(response.status()) ? 75 : 1
      throw fail(`HTTP ${response.status()} loading ${url}`, exitCode)
    }

    await page.locator(process.env.CAPTURE_READY_SELECTOR || 'body').waitFor({ state: 'visible', timeout: 15000 })
    await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 15000 }).catch(error => {
      throw fail(`Fonts did not finish loading: ${error.message}`)
    })

    const start = await startForCapture(page)
    console.log(`Capture ${name}: auto-start ${start.clicked ? 'clicked' : start.reason}`)
    await page.waitForTimeout(1200)

    await page.screenshot({
      path: join(output, `final-${name}.png`),
      timeout: 30000,
    }).catch(error => {
      if (error.name === 'TimeoutError' || !browser.isConnected()) throw transient(error)
      throw error
    })

    if (failures.length) {
      const statuses = failures.filter(item => typeof item === 'object').map(item => item.status)
      const message = failures.map(item => typeof item === 'object' ? item.message : item).join('; ')
      throw fail(`[${name}] rendering failures: ${message}`, statuses.some(code => transientCodes.has(code)) ? 75 : 1)
    }

    await page.close()
  }
} catch (error) {
  console.error(error)
  exitCode = error.exitCode || 1
} finally {
  if (browser) {
    await browser.close().catch(error => {
      console.error(error)
      if (!exitCode) exitCode = 75
    })
  }
}
process.exit(exitCode)
