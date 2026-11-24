// Usage: node tools/dom-tree.mjs <url> <width> [--h=900] [--wait=14000] [--depth=6] [--out=name] [--from=<css selector>]
// Dumps the DOM as an indented outline: tag, class, data-testid, document-space box and the styles that matter for layout/scroll.
import { chromium } from 'playwright-core'
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opts = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')))
const [url, width] = args.filter(a => !a.startsWith('--'))
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const executablePath = join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
const browser = await chromium.launch({ executablePath })
const page = await browser.newPage({ viewport: { width: +width, height: +(opts.h || 900) } })
await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
await page.waitForTimeout(+(opts.wait || 14000))
const lines = await page.evaluate(({ depth, from }) => {
  const out = []
  const root = document.querySelector(from || 'body')
  const walk = (el, d) => {
    if (d > depth) return
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el)
    const tid = el.getAttribute('data-testid')
    const txt = el.children.length ? '' : (el.textContent || '').trim().slice(0, 40)
    const st = [cs.position !== 'static' && cs.position, cs.display !== 'block' && cs.display, cs.opacity !== '1' && `op${cs.opacity}`, cs.transform !== 'none' && `tf:${cs.transform}`, cs.filter !== 'none' && `f:${cs.filter}`, cs.zIndex !== 'auto' && `z${cs.zIndex}`, cs.overflow !== 'visible' && `ov:${cs.overflow}`, cs.maskImage !== 'none' && 'mask'].filter(Boolean).join(' ')
    out.push(`${'  '.repeat(d)}${el.tagName.toLowerCase()}${tid ? `[${tid}]` : ''}.${String(el.className?.baseVal ?? el.className).split(' ').slice(0, 3).join('.')} x${r.x.toFixed(0)} y${(r.y + scrollY).toFixed(0)} ${r.width.toFixed(0)}x${r.height.toFixed(0)} ${st} ${txt ? `"${txt}"` : ''}`)
    for (const c of el.children) walk(c, d + 1)
  }
  walk(root, 0)
  return out
}, { depth: +(opts.depth || 6), from: opts.from })
mkdirSync('.measure', { recursive: true })
const file = `.measure/${opts.out || 'dom'}-${width}.txt`
writeFileSync(file, lines.join('\n'))
console.log(`${lines.length} nodes -> ${file}; scrollHeight=${await page.evaluate(() => document.documentElement.scrollHeight)}`)
await browser.close()
