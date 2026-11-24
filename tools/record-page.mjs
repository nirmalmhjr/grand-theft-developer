// Usage: node tools/record-page.mjs <url> <w> <h> <seconds> <outDir>   -> outDir/*.webm (Playwright video of a real-time load)
import { chromium } from 'playwright-core'
import { readdirSync, mkdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const [url, w, h, secs, out] = process.argv.slice(2)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
mkdirSync(out, { recursive: true })
const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, recordVideo: { dir: out, size: { width: +w, height: +h } } })
const page = await ctx.newPage()
await page.goto(url, { waitUntil: 'load' })
await page.waitForTimeout(+secs * 1000)
await ctx.close(); await browser.close()
