// Usage: node tools/intro-fps.mjs <url> [--cpu=4] [--dpr=3] [--width=390 --height=844] [--runs=3]
// Frame times of the hero intro on a throttled phone: every animation frame from the loader's fade-out until the
// intro hands scroll back (data-intro="done"), plus the time from navigation to that point. Median of runs.
import { chromium } from 'playwright-core'
import { readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
const args = process.argv.slice(2)
const opts = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')))
const [url] = args.filter((a) => !a.startsWith('--'))
const cpu = +(opts.cpu || 4), dpr = +(opts.dpr || 3), runs = +(opts.runs || 3)
const width = +(opts.width || 390), height = +(opts.height || 844)
const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter((d) => d.startsWith('chromium-')).sort().pop()
const browser = await chromium.launch({ executablePath: join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing') })
const results = []
for (let i = 0; i < runs; i++) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, isMobile: true, hasTouch: true })
  const page = await ctx.newPage()
  const cdp = await ctx.newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu })
  await page.addInitScript(() => {
    window.__f = []
    let last = 0
    const loop = (t) => {
      const intro = document.querySelector('.page')?.dataset.intro
      if (intro === 'playing') { if (last) window.__f.push(t - last); last = t } else last = 0
      if (intro !== 'done') requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  })
  const t0 = Date.now()
  await page.goto(url)
  await page.waitForFunction(() => document.querySelector('.page')?.dataset.intro === 'done', null, { timeout: 90000, polling: 50 })
  const done = Date.now() - t0
  const f = (await page.evaluate(() => window.__f)).sort((a, b) => a - b)
  const p = (q) => f[Math.min(f.length - 1, Math.floor(f.length * q))]
  results.push({ done, frames: f.length, p50: p(0.5), p90: p(0.9), long: f.filter((x) => x > 50).length, fps: f.length / (f.reduce((s, x) => s + x, 0) / 1000) })
  await ctx.close()
}
results.sort((a, b) => a.fps - b.fps)
const r = results[Math.floor(results.length / 2)]
console.log(`CPU x${cpu} DPR ${dpr}: scroll free at ${(r.done / 1000).toFixed(1)}s; intro ${r.frames} frames, ${r.fps.toFixed(0)} fps, p50 ${r.p50.toFixed(0)}ms p90 ${r.p90.toFixed(0)}ms, >50ms: ${r.long}`)
await browser.close()
