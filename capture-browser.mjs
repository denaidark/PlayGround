import { createRequire } from 'node:module'
import { readFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const runtime = join(process.env.HOME, '.local/share/omgithub-playwright')
const require = createRequire(join(runtime, 'package.json'))
const { chromium } = require('playwright')
const config = JSON.parse(readFileSync(join(runtime, process.platform === 'darwin' ? 'metal.json' : 'linux.json'), 'utf8'))
const url = process.env.CAPTURE_URL
const output = process.env.CAPTURE_DIR
if (!url || !output) throw new Error('Set CAPTURE_URL and CAPTURE_DIR.')
let target
try { target = new URL(url) } catch { throw new Error('CAPTURE_URL must be an absolute HTTP or HTTPS URL.') }
if (!['http:', 'https:'].includes(target.protocol)) throw new Error('CAPTURE_URL must use HTTP or HTTPS.')

mkdirSync(output, { recursive: true })
if (process.platform === 'linux') process.env.DISPLAY ||= ':' + readFileSync(join(runtime, 'display'), 'utf8').trim()
const lightArgs = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-gpu-compositing', '--disable-gpu-rasterization', '--enable-unsafe-webgpu']
const patience = Number(process.env.CAPTURE_TIMEOUT_MS || 120000)
const infra = error => Object.assign(error, { exitCode: 75 })
let browser
let exitCode = 0
try {
  browser = await chromium.launch({ ...config.browser.launchOptions, args: lightArgs, timeout: 30000 }).catch(error => { throw infra(error) })
  for (const [name, width, height] of [['desktop', 1280, 800], ['mobile', 390, 844]]) {
    const page = await browser.newPage({ viewport: { width, height } }).catch(error => { throw infra(error) })
    page.setDefaultTimeout(patience)
    const renderErrors = []
    page.on('pageerror', error => renderErrors.push(error.message))
    page.on('response', response => {
      try {
        if (response.status() >= 400 && new URL(response.url()).origin === target.origin) renderErrors.push(`HTTP ${response.status()} ${response.url()}`)
      } catch {}
    })
    let response
    try { response = await page.goto(url, { waitUntil: 'load', timeout: patience }) }
    catch (error) { throw infra(error) }
    if (!response) throw infra(new Error(`No navigation response for ${url}`))
    if (response.status() >= 500 || [408, 429].includes(response.status())) throw infra(new Error(`Temporary preview response: HTTP ${response.status()}`))
    if (!response.ok()) throw new Error(`Preview returned HTTP ${response.status()} for ${url}`)
    try {
      await page.locator('body').waitFor({ state: 'visible' })
      await page.waitForFunction(() => document.fonts.status === 'loaded', { timeout: patience })
      await page.waitForFunction(() => {
        const body = document.body
        return !!body && body.innerText.trim().length > 0 && [...body.querySelectorAll('*')].some(node => {
          const box = node.getBoundingClientRect()
          const style = getComputedStyle(node)
          return box.width > 0 && box.height > 0 && style.visibility !== 'hidden' && style.display !== 'none'
        })
      }, { timeout: patience })
    } catch (error) {
      if (error.name === 'TimeoutError') throw new Error(`Rendered content did not become visible at ${url}: ${error.message}`)
      throw error
    }
    await page.waitForTimeout(1000)
    await page.screenshot({ path: join(output, `final-${name}.png`), fullPage: false, timeout: patience }).catch(error => {
      if (error.name === 'TimeoutError' || !browser.isConnected()) throw infra(error)
      throw error
    })
    await page.close().catch(error => { throw infra(error) })
    if (renderErrors.length) throw new Error(`Page rendering failed: ${renderErrors.join('; ')}`)
    console.log(`Captured ${name} (${width}x${height}) from ${url}`)
  }
} catch (error) {
  console.error(error)
  exitCode = error.exitCode || 1
} finally {
  await browser?.close().catch(error => { console.error(error); exitCode ||= 75 })
}
process.exitCode = exitCode
