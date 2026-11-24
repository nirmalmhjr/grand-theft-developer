// Usage: node tools/measure.mjs <url> <width> [--h=900] [--scroll=0] [--maxY=1800] [--out=name] [selector ...]
// Dumps bounding boxes + key computed styles. With no selector, dumps every visible element whose top is above maxY.
import { chromium } from 'playwright-core'
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs'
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
await page.waitForTimeout(+(opts.wait || 6000))
if (opts.scroll) { await page.evaluate(y => window.scrollTo(0, y), +opts.scroll); await page.waitForTimeout(1500) }
mkdirSync('.measure', { recursive: true })
if (opts.shot) await page.screenshot({ path: `.measure/${opts.shot}.png` })
const data = await page.evaluate(({ selectors, maxY }) => {
  const props = ['position','display','fontFamily','fontSize','fontWeight','lineHeight','letterSpacing','textTransform','color','backgroundColor','borderRadius','padding','margin','opacity','zIndex','objectFit','objectPosition','mixBlendMode','transform','filter','textShadow','boxShadow','border','textAlign','backgroundImage']
  const els = selectors.length ? selectors.flatMap(s => [...document.querySelectorAll(s)]) : [...document.body.querySelectorAll('*')]
  return els.map(el => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el)
    if (!selectors.length && (r.width === 0 || r.height === 0 || r.top + scrollY > maxY || cs.visibility === 'hidden')) return null
    const style = {}; for (const p of props) style[p] = cs[p]
    return { tag: el.tagName.toLowerCase(), cls: String(el.className?.baseVal ?? el.className).slice(0, 80), id: el.id, text: el.children.length ? '' : el.textContent.trim().slice(0, 60),
      src: el.currentSrc || el.getAttribute('src') || '', x: +r.x.toFixed(2), y: +(r.y + scrollY).toFixed(2), w: +r.width.toFixed(2), h: +r.height.toFixed(2), style }
  }).filter(Boolean)
}, { selectors, maxY: +(opts.maxY || 1800) })
const out = `.measure/${opts.out || 'measure'}-${width}.json`
writeFileSync(out, JSON.stringify(data, null, 1))
console.log(`${data.length} elements -> ${out}; scrollHeight=${await page.evaluate(() => document.documentElement.scrollHeight)}`)
await browser.close()
