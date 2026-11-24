// Usage: node tools/styles.mjs <url> <width> [--h=900] [--wait=14000] <selector> ...
// Prints each matching element's document box and the computed styles that matter for layout and type.
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opts = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')))
const [url, width, ...selectors] = args.filter(a => !a.startsWith('--'))
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const executablePath = join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
const browser = await chromium.launch({ executablePath })
const page = await browser.newPage({ viewport: { width: +width, height: +(opts.h || 900) } })
await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
await page.waitForTimeout(+(opts.wait || 14000))
const props = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'textTransform', 'color', 'backgroundColor', 'backgroundImage', 'padding', 'margin', 'gap', 'borderRadius', 'display', 'gridTemplateColumns', 'gridTemplateRows', 'aspectRatio', 'filter', 'opacity', 'maxWidth', 'justifyContent', 'alignItems', 'height']
for (const sel of selectors) {
  const res = await page.evaluate(({ sel, props }) => [...document.querySelectorAll(sel)].slice(0, 6).map(el => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el)
    return { box: [r.x, r.y + scrollY, r.width, r.height].map(n => Math.round(n * 10) / 10), text: (el.textContent || '').trim().slice(0, 50), cls: String(el.className?.baseVal ?? el.className), st: Object.fromEntries(props.map(p => [p, cs[p]]).filter(([, v]) => v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)')) }
  }), { sel, props })
  console.log('###', sel); for (const r of res) console.log(JSON.stringify(r))
}
await browser.close()
