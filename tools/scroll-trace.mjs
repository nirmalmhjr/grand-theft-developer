// Usage: node tools/scroll-trace.mjs <url> [--width=390 --height=844] [--cpu=6] [--step=300] [--out=name]
// Phone-style profile of scrolling: waits for the intro, then scrolls the page with touch gestures in steps while
// recording a Chrome trace. Reports, per section under the viewport, how long frames took (from the trace's
// frame events) and where main-thread and raster time went (script, style, layout, paint, raster, decode,
// video), so a slow section shows what makes it slow. The raw trace goes to .measure/trace-<out>.json.
import { chromium } from 'playwright-core'
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const args = process.argv.slice(2)
const opts = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')))
const [url] = args.filter((a) => !a.startsWith('--'))
const width = +(opts.width || 390)
const height = +(opts.height || 844)
const cpu = +(opts.cpu || 6)
const step = +(opts.step || 300)
const out = opts.out || 'phone'

const cache = join(homedir(), 'Library/Caches/ms-playwright')
const dir = readdirSync(cache).filter((d) => d.startsWith('chromium-')).sort().pop()
const executablePath = join(cache, dir, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')
const browser = await chromium.launch({ executablePath })
const touch = width < 1024
const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: touch ? 3 : 1, isMobile: touch, hasTouch: touch })
const page = await ctx.newPage()
page.on('pageerror', (e) => console.log('PAGEERROR', e.message))
const cdp = await ctx.newCDPSession(page)

await page.goto(url)
await page.waitForFunction(() => document.querySelector('.page')?.dataset.intro === 'done', null, { timeout: 60000 })
await page.waitForTimeout(6000) // videos and pictures arrive
if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu })

// Section boxes (document coordinates), to name what is on screen at each scroll position.
const sections = await page.evaluate(() => [...document.querySelectorAll('main > section, main > div, footer')].map((el) => {
  const b = el.getBoundingClientRect()
  return { name: el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.className.split(' ')[0] || el.tagName, top: b.top + scrollY, bottom: b.bottom + scrollY }
}))
const at = (y) => sections.filter((s) => s.top <= y + height * 0.5 && s.bottom > y + height * 0.5).map((s) => s.name).pop() || '?'

const events = []
cdp.on('Tracing.dataCollected', (e) => events.push(...e.value))
const done = new Promise((r) => cdp.once('Tracing.tracingComplete', r))
await cdp.send('Tracing.start', {
  transferMode: 'ReportEvents',
  traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'disabled-by-default-devtools.timeline.frame', 'benchmark', 'cc', 'gpu', 'media'] },
})

// Scroll in steps, marking each step's scroll position in the trace (console.timeStamp).
const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)
for (let y = 0; y < max;) {
  await page.evaluate((y) => console.timeStamp(`y=${y}`), y)
  await cdp.send('Input.synthesizeScrollGesture', { x: width / 2, y: height * 0.7, yDistance: -step, speed: 900, gestureSourceType: touch ? 'touch' : 'mouse', preventFling: true })
  await page.waitForTimeout(80)
  const ny = await page.evaluate(() => scrollY)
  if (ny <= y) break
  y = ny
}
await cdp.send('Tracing.end')
await done
mkdirSync('.measure', { recursive: true })
writeFileSync(`.measure/trace-${out}.json`, JSON.stringify(events))

// Scroll marks -> time ranges -> section.
const marks = events.filter((e) => e.name === 'TimeStamp' && e.args?.data?.message?.startsWith('y=')).map((e) => ({ ts: e.ts, y: +e.args.data.message.slice(2) })).sort((a, b) => a.ts - b.ts)
const sectionAt = (ts) => {
  let m = marks[0]
  for (const k of marks) if (k.ts <= ts) m = k
  return at(m.y)
}
const rendererPid = events.find((e) => e.name === 'TimeStamp')?.pid
const mainTid = events.find((e) => e.name === 'TimeStamp')?.tid
const KINDS = {
  script: ['FunctionCall', 'EvaluateScript', 'TimerFire', 'FireAnimationFrame', 'EventDispatch', 'v8.callFunction'],
  style: ['UpdateLayoutTree', 'RecalculateStyles'],
  layout: ['Layout'],
  paint: ['Paint', 'PaintImage', 'UpdateLayer', 'Layerize', 'PrePaint'],
  commit: ['Commit', 'CompositeLayers'],
}
const stats = {}
const bucket = (name) => (stats[name] ??= { frames: [], script: 0, style: 0, layout: 0, paint: 0, commit: 0, raster: 0, decode: 0, video: 0, start: Infinity, end: 0 })
// Main-thread time by kind (top-level complete events only, so nested time isn't counted twice).
const top = events.filter((e) => e.pid === rendererPid && e.tid === mainTid && e.ph === 'X' && e.dur).sort((a, b) => a.ts - b.ts)
let until = 0
for (const e of top) {
  const kind = Object.keys(KINDS).find((k) => KINDS[k].includes(e.name))
  if (!kind) continue
  if (e.ts < until && kind === 'script') continue
  if (kind === 'script') until = e.ts + e.dur
  const s = bucket(sectionAt(e.ts))
  s[kind] += e.dur / 1000
}
// Raster and image decode (other threads of the renderer), and video decode (media).
for (const e of events) {
  if (e.ph !== 'X' || !e.dur || e.ts < marks[0]?.ts) continue
  const s = () => bucket(sectionAt(e.ts))
  if (e.pid === rendererPid && (e.name === 'RasterTask' || e.name === 'TileManager::RunRasterTask')) s().raster += e.dur / 1000
  else if (e.pid === rendererPid && /Decode(Image|LazyPixelRef)|ImageDecodeTask/.test(e.name)) s().decode += e.dur / 1000
  else if (/VideoDecode|Decoder::Decode|FFmpegVideoDecoder|VpxVideoDecoder|DecodeFrame/.test(e.name)) s().video += e.dur / 1000
}
// Frame durations: time between presented frames (PipelineReporter in the compositor), per section.
const frames = events.filter((e) => e.name === 'PipelineReporter' && e.ph === 'b' && e.pid === rendererPid).map((e) => e.ts).sort((a, b) => a - b)
for (let i = 1; i < frames.length; i++) {
  const s = bucket(sectionAt(frames[i]))
  s.frames.push((frames[i] - frames[i - 1]) / 1000)
  s.start = Math.min(s.start, frames[i]); s.end = Math.max(s.end, frames[i])
}
const pct = (a, p) => (a.length ? [...a].sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(a.length * p))].toFixed(0) : '-')
console.log(`${width}x${height}, CPU x${cpu}, ${marks.length} steps of ${step}px`)
console.log('section'.padEnd(22), 'secs', 'frames', 'p50', 'p90', '>50ms', '| ms: script style layout paint commit raster decode video')
for (const [name, s] of Object.entries(stats)) {
  const secs = s.end > s.start ? (s.end - s.start) / 1e6 : 0
  const r = (v) => v.toFixed(0).padStart(5)
  console.log(name.slice(0, 22).padEnd(22), secs.toFixed(1).padStart(4), String(s.frames.length).padStart(6), pct(s.frames, 0.5).padStart(4), pct(s.frames, 0.9).padStart(4), String(s.frames.filter((f) => f > 50).length).padStart(5), '|', r(s.script), r(s.style), r(s.layout), r(s.paint), r(s.commit), r(s.raster), r(s.decode), r(s.video))
}
await browser.close()
