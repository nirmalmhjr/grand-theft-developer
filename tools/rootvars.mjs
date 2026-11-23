// Usage: node tools/rootvars.mjs <url> <width> <height> <regex>   -> prints resolved custom properties on :root (and body) matching regex
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const [url, w, h, re] = process.argv.slice(2)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
const page = await browser.newPage({ viewport: { width: +w, height: +h } })
await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {})
await page.waitForTimeout(2500)
const out = await page.evaluate(re => {
  const r = new RegExp(re), probe = document.createElement('div'), res = {}
  document.body.append(probe)
  const names = new Set()
  for (const ss of document.styleSheets) { try { for (const rule of ss.cssRules) { if (rule.style) for (const p of rule.style) if (p.startsWith('--') && r.test(p)) names.add(p) } } catch {} }
  for (const n of names) { probe.style.cssText = `width:var(${n});`; const cs = getComputedStyle(document.documentElement).getPropertyValue(n); res[n] = cs.trim() + ' => ' + getComputedStyle(probe).width }
  return res
}, re)
for (const [k, v] of Object.entries(out)) console.log(k, v)
await browser.close()
