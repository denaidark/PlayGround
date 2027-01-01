import { paceFrames } from './capture-pace.mjs'
import { startForCapture } from './capture-start.mjs'
import captures from './wip-screenshots.cjs'
import { createRequire } from 'node:module'
import { readFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')
captures.instrument({ chromium })
const config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
if (process.platform === 'linux') process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
const url = process.env.CAPTURE_URL, output = process.env.CAPTURE_DIR
if (!url || !output) throw new Error('Set CAPTURE_URL and CAPTURE_DIR.')
mkdirSync(output, { recursive: true })
// A heavy 3D game can need a minute to start on two busy CPUs without a graphics card.
const patience = 120000
const transient = error => { throw Object.assign(error, { exitCode: 75 }) }
// On Linux everything is drawn in software. Only the 3D canvas uses the graphics process here: when it also
// draws the page, a heavy game can block the page load for minutes. WebGPU needs the standard settings.
const light = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-compositing', '--disable-gpu-rasterization', '--enable-unsafe-webgpu']
const standard = config.browser.launchOptions
let browser
async function capture(launch, switchForWebGpu) {
  browser = await chromium.launch({ ...launch, timeout: 30000 }).catch(transient)
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height } }).catch(transient)
    page.setDefaultTimeout(patience)
    await page.addInitScript(paceFrames)
    const failures = []
    page.on('pageerror', error => { console.error(error.message); failures.push(error.message) })
    page.on('response', response => { if (response.status() >= 400 && new URL(response.url()).origin === new URL(url).origin) failures.push(`HTTP ${response.status()}: ${response.url()}`) })
    const response = await page.goto(url, { waitUntil: 'load', timeout: patience }).catch(transient)
    if (!response?.ok()) throw Object.assign(new Error(`HTTP ${response?.status()} loading preview`), { exitCode: !response || [408, 429, 500, 502, 503, 504].includes(response.status()) ? 75 : 1 })
    await page.locator(process.env.CAPTURE_READY_SELECTOR || 'body').waitFor({ state: 'visible' })
    await page.waitForFunction(() => document.fonts.status === 'loaded')
    const start = await startForCapture(page, {
      clickTimeout: 10000,
      enabled: process.env.CAPTURE_AUTO_START !== 'false',
      selector: process.env.CAPTURE_START_SELECTOR || ''
    })
    console.log(`Capture ${name}: auto-start ${start.clicked ? 'clicked' : start.reason}`)
    await page.waitForTimeout(1000)
    if (switchForWebGpu && await page.evaluate(() => window.__omgithubWebGpu)) return false
    await page.evaluate(() => window.__omgithubHoldFrames?.(true))
    await page.screenshot({ path: join(output, `final-${name}.png`), timeout: patience }).catch(error => {
      if (error.name === 'TimeoutError' || !browser.isConnected()) transient(error)
      throw error
    })
    if (process.env.CAPTURE_STRICT === '1' && failures.length) throw new Error(`Published build failed: ${failures.join('; ')}`)
    await page.close()
  }
  return true
}
try {
  const linux = process.platform === 'linux'
  if (!await capture(linux ? { ...standard, args: light } : standard, linux)) {
    console.log('Capture: the page uses WebGPU')
    await browser.close()
    await capture(standard, false)
  }
} catch (error) { console.error(error); process.exitCode = error.exitCode || 1 }
finally { await browser?.close().catch(error => { console.error(error); process.exitCode ||= 75 }) }
