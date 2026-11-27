// Usage: node tools/perf.mjs <url> [--device=phone|desktop] [--net=4g|wifi|none] [--cpu=4] [--out=name]
// Loads the page on a throttled phone (or desktop), reports when the loader leaves and the intro ends, how many
// bytes went over the wire before that (and to which files), then scrolls through the page with touch-style
// native scrolling (phone) or the wheel (desktop) and reports frame times while scrolling, plus which images
// were still blank when they came into view.
import { chromium } from 'playwright-core'
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opts = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')))
const [url] = args.filter(a => !a.startsWith('--'))
const device = opts.device || 'phone'
const NETS = {
  '4g': { latency: 150, downloadThroughput: 9e6 / 8, uploadThroughput: 1.5e6 / 8 },
  wifi: { latency: 40, downloadThroughput: 30e6 / 8, uploadThroughput: 15e6 / 8 },
}
const net = NETS[opts.net || '4g']
const cpu = +(opts.cpu || (device === 'phone' ? 4 : 1))

const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter(d => d.startsWith('chromium-')).sort().pop()
const executablePath = join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
const browser = await chromium.launch({ executablePath })
const ctx = await browser.newContext(device === 'phone'
  ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
  : { viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()
page.on('pageerror', e => console.log('PAGEERROR', e.message))
const cdp = await ctx.newCDPSession(page)
await cdp.send('Network.enable')
await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
if (net) await cdp.send('Network.emulateNetworkConditions', { offline: false, ...net })
if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu })

// Bytes received per request, with the time each finished.
const reqs = new Map()
const t0 = Date.now()
cdp.on('Network.requestWillBeSent', e => reqs.set(e.requestId, { url: e.request.url, start: Date.now() - t0, bytes: 0 }))
cdp.on('Network.dataReceived', e => { const r = reqs.get(e.requestId); if (r) r.bytes += e.encodedDataLength || e.dataLength })
cdp.on('Network.loadingFinished', e => { const r = reqs.get(e.requestId); if (r) { r.end = Date.now() - t0; r.bytes = e.encodedDataLength || r.bytes } })

await page.goto(url, { waitUntil: 'commit' })
await page.waitForSelector('[data-testid=loader]', { state: 'attached', timeout: 30000 }).catch(() => {})
const loaderGone = await page.waitForSelector('[data-testid=loader]', { state: 'detached', timeout: 60000 }).then(() => Date.now() - t0).catch(() => -1)
const introDone = await page.waitForFunction(() => document.querySelector('.page')?.dataset.intro === 'done', null, { timeout: 60000 }).then(() => Date.now() - t0).catch(() => -1)
const short = (u) => u.replace(/^https?:\/\/[^/]+/, '').replace(/\/assets\//, '').replace(/-[A-Za-z0-9_]{8}\./, '.').slice(-70)
const kb = (b) => `${(b / 1024).toFixed(0)}KB`
const before = [...reqs.values()].filter(r => r.start <= loaderGone)
console.log(`loader gone ${(loaderGone / 1000).toFixed(1)}s, intro done ${(introDone / 1000).toFixed(1)}s`)
console.log(`requests started before loader left: ${before.length}, ${kb(before.reduce((s, r) => s + r.bytes, 0))} received by now`)
for (const r of before.sort((a, b) => b.bytes - a.bytes).slice(0, 12)) console.log(`  ${kb(r.bytes).padStart(7)}  ${r.end ? `done ${(r.end / 1000).toFixed(1)}s` : 'still loading'}  ${short(r.url)}`)

// Scroll the page top to bottom; sample frame durations and blank images as they enter the viewport.
await page.evaluate(() => {
  window.__frames = []
  let last = performance.now()
  const loop = (t) => { window.__frames.push(t - last); last = t; if (!window.__stopFrames) requestAnimationFrame(loop) }
  requestAnimationFrame(loop)
  window.__blank = new Set()
  const check = () => {
    for (const img of document.querySelectorAll('main img, main video')) {
      const b = img.getBoundingClientRect()
      if (b.bottom < 0 || b.top > innerHeight || b.width === 0) continue
      const ready = img.tagName === 'VIDEO' ? img.readyState >= 2 || !!img.poster : img.complete && img.naturalWidth > 0
      if (!ready) window.__blank.add((img.currentSrc || img.src).split('/').pop().slice(0, 40))
    }
    if (!window.__stopFrames) setTimeout(check, 100)
  }
  check()
})
const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)
const vh = device === 'phone' ? 844 : 900
const scrollStart = Date.now()
if (device === 'phone') {
  // A finger flick every ~600ms, each moving about 0.9 screens (native touch scrolling, as on a phone).
  for (let y = 0; y < height;) {
    const step = Math.min(vh * 0.9, height - y)
    await cdp.send('Input.synthesizeScrollGesture', { x: 195, y: 600, yDistance: -step, speed: 1600, gestureSourceType: 'touch', preventFling: true })
    y = await page.evaluate(() => scrollY)
    if (y >= height - 2) break
    await page.waitForTimeout(250)
  }
} else {
  for (let y = 0; y < height; y += 120) { await page.mouse.wheel(0, 120); await page.waitForTimeout(40) }
  await page.waitForTimeout(1500)
}
const scrollTime = Date.now() - scrollStart
const res = await page.evaluate(() => { window.__stopFrames = true; return { frames: window.__frames, blank: [...window.__blank] } })
const f = res.frames.slice(5).sort((a, b) => a - b)
const pct = (p) => f[Math.min(f.length - 1, Math.floor(f.length * p))].toFixed(1)
const jank = f.filter(x => x > 50).length
console.log(`scrolled ${height}px in ${(scrollTime / 1000).toFixed(1)}s; frames ${f.length}: median ${pct(0.5)}ms, p90 ${pct(0.9)}ms, p99 ${pct(0.99)}ms, >50ms: ${jank}`)
console.log(`blank in view while scrolling: ${res.blank.length ? res.blank.join(', ') : 'none'}`)
const total = [...reqs.values()].reduce((s, r) => s + r.bytes, 0)
console.log(`total received by end: ${kb(total)}`)
mkdirSync('.measure', { recursive: true })
writeFileSync(`.measure/perf-${opts.out || device}.json`, JSON.stringify({ loaderGone, introDone, reqs: [...reqs.values()], frames: res.frames, blank: res.blank }, null, 1))
await browser.close()
