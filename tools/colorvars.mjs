// Usage: node tools/colorvars.mjs <url> <w> <h> <var> [var...]  -> resolved colour of each custom property (on body)
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const [url, w, h, ...vars] = process.argv.slice(2)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
const page = await browser.newPage({ viewport: { width: +w, height: +h } })
await page.goto(url, { waitUntil: 'domcontentloaded' })
await page.waitForTimeout(1500)
console.log(await page.evaluate(vars => { const p = document.createElement('i'); document.body.append(p); return vars.map(v => { p.style.color = `var(${v})`; p.style.width = `var(${v})`; return v + ' = ' + getComputedStyle(p).color + ' | ' + getComputedStyle(document.body).getPropertyValue(v).trim().slice(0, 60) }).join('\n') }, vars))
await browser.close()
