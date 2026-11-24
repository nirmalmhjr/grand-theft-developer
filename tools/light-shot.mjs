// Usage: node tools/light-shot.mjs <url> <width> <height> <y> <mouseX> <mouseY> <out.png>
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const [url, width, height, y, mx, my, out] = process.argv.slice(2)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
const page = await browser.newPage({ viewport: { width: +width, height: +height } })
await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
await page.waitForTimeout(9000)
await page.evaluate(v => window.scrollTo(0, v), +y)
await page.mouse.move(+mx - 50, +my); await page.mouse.move(+mx, +my, { steps: 5 })
await page.waitForTimeout(1500)
await page.screenshot({ path: out })
await browser.close()
