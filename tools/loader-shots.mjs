// Usage: node tools/loader-shots.mjs <url> <w> <h> <prefix> <ms,ms,...>  -> screenshots at given ms after navigation commit
import { chromium } from 'playwright-core'
import { readdirSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
const [url, w, h, prefix, times] = process.argv.slice(2)
const c = homedir() + '/Library/Caches/ms-playwright'
const d = readdirSync(c).filter(x => x.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: `${c}/${d}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing` })
const page = await browser.newPage({ viewport: { width: +w, height: +h } })
mkdirSync('.measure/loader', { recursive: true })
const t0 = Date.now()
page.goto(url, { waitUntil: 'commit' }).catch(() => {})
for (const ms of times.split(',').map(Number)) {
  const wait = ms - (Date.now() - t0); if (wait > 0) await page.waitForTimeout(wait)
  await page.screenshot({ path: `.measure/loader/${prefix}-${ms}.png` }).catch(e => console.log('shot fail', ms, e.message))
}
await browser.close()
