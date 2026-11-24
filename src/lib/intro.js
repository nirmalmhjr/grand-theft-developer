// Hero intro: twelve art layers flown in on a canvas with a GSAP timeline.
// Ported from the live site's own timeline and renderer: every duration, delay, depth and ease below is its value.
import gsap from 'gsap'

const DARK = '#0C0D1B'
const ENTER = 2.6 // HeroEnterDuration
const SHARD_FADE_IN_DELAY = 0.5571428571428572
const TOTAL_FRAMES = 140
// Live: 'power3.inOut', which keeps each piece a dark silhouette (same colour as the background) until the last
// moment. 'power2.out' lifts the silhouette early so every piece is readable while it flies in.
const REVEAL_EASE = 'power2.out'

// Layers in draw order (first = bottom). z = starting depth, delay = when the dark silhouette starts to lift.
const PIECES_DEFAULT = [
  ['j&l', -4314, 0.4642857142857143], ['gator', -5486, 0.5571428571428572], ['boobie', -6533, 0.65],
  ['gal', -7759, 0.7428571428571429], ['biker', -8923, 0.8357142857142859], ['heli', -10080, 0.9285714285714286],
  ['raul', -11246, 1.0214285714285714], ['lambo', -12331, 1.1142857142857143], ['speedboat', -13335, 1.2071428571428573],
]
const PIECES_ULTRAWIDE = [
  ['j&l', -4314, 0.4642857142857143], ['heli', -5337, 0.5571428571428572], ['boobie', -6533, 0.65],
  ['lambo', -7760, 0.7428571428571429], ['speedboat', -9177, 0.8357142857142859], ['gator', -9440, 0.9285714285714286],
  ['biker', -19197, 1.0214285714285714], ['raul', -15243, 1.1142857142857143], ['gal', -16634, 1.2071428571428573],
]
export const ULTRAWIDE_QUERY = '(min-aspect-ratio: 2.25), (min-width: 0px) and (max-width: 767.98px) and (min-aspect-ratio: 2)'

class Layer {
  constructor(name, z) {
    this.name = name
    this.startZ = z
    this.x = 0; this.y = 0; this.z = 0; this.scale = 1; this.alpha = 1; this.reveal = 0
    this.shadowColor = 'rgba(0,0,0,0)'; this.shadowOpacity = 0; this.shadowBlur = 0; this.shadowX = 0; this.shadowY = 0
    this.mask = 1; this.maskSoftness = 200
  }
}

// Draw one frame. `stage.camera` scales the artwork about the canvas centre; `stage.clip` (0..1) eases the
// canvas clip from the whole canvas to the poster box so the last frame matches the cropped poster exactly.
function draw({ ctx, canvas, layers, images, stage, off }) {
  const W = canvas.clientWidth, H = canvas.clientHeight
  ctx.clearRect(0, 0, W, H)
  ctx.save()
  if (stage.useClip && stage.clip > 0) {
    const k = stage.clip, bw = stage.boxW, bh = stage.boxH
    const cw = W + (bw - W) * k, ch = H + (bh - H) * k
    ctx.beginPath(); ctx.rect((W - cw) / 2, (H - ch) / 2, cw, ch); ctx.clip()
  }
  ctx.translate(W / 2, H / 2); ctx.scale(stage.camera, stage.camera); ctx.translate(-W / 2, -H / 2)
  const fw = images[0].naturalWidth, fh = images[0].naturalHeight
  const gx = (W - fw) / 2, gy = (H - fh) / 2, hx = fw / 2, hy = fh / 2
  const ix = Math.round(-hx), iy = Math.round(-hy)
  const { canvas: oc, ctx: t } = off
  if (oc.width !== fw || oc.height !== fh) { oc.width = fw; oc.height = fh }
  const sorted = [...layers].sort((a, b) => a.zIndex - b.zIndex)
  for (const L of sorted) {
    if (L.alpha <= 0) continue
    const img = images[L.zIndex]
    const persp = 5000 / (5000 + Math.max(L.z, -4999))
    const px = L.x * persp, py = L.y * persp, sc = L.scale * persp
    ctx.save()
    ctx.globalAlpha = L.alpha
    ctx.translate(gx + px + hx, gy + py + hy)
    if (sc !== 1) ctx.scale(sc, sc)
    if (L.shadowOpacity > 0) {
      t.clearRect(0, 0, fw, fh); t.drawImage(img, 0, 0)
      t.save(); t.globalCompositeOperation = 'source-in'; t.fillStyle = L.shadowColor; t.fillRect(0, 0, fw, fh); t.restore()
      ctx.save(); ctx.globalAlpha = L.shadowOpacity
      ctx.filter = L.shadowBlur > 0 ? `blur(${L.shadowBlur}px)` : ''
      ctx.translate(L.shadowX, L.shadowY); ctx.drawImage(oc, ix, iy); ctx.restore()
    }
    const m = Math.max(0, Math.min(1, L.mask))
    if (m <= 0) { ctx.restore(); continue }
    if (m >= 1) ctx.drawImage(img, ix, iy)
    else {
      const a = Math.round(fh * m), s = Math.min(Math.round(L.maskSoftness), a, 0.5 * fh), l = Math.max(a - s, 0)
      t.clearRect(0, 0, fw, fh); t.drawImage(img, 0, 0); t.clearRect(0, a, fw, fh - a)
      if (s > 0) {
        const g = t.createLinearGradient(0, 0, 0, a)
        g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(l / a, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)')
        t.save(); t.globalCompositeOperation = 'destination-in'; t.fillStyle = g; t.fillRect(0, 0, fw, a); t.restore()
      }
      ctx.drawImage(oc, ix, iy)
    }
    if (L.reveal > 0) {
      t.clearRect(0, 0, fw, fh); t.drawImage(img, 0, 0)
      t.save(); t.globalCompositeOperation = 'source-in'; t.fillStyle = DARK; t.fillRect(0, 0, fw, fh); t.restore()
      ctx.save(); ctx.globalAlpha = L.reveal; ctx.drawImage(oc, ix, iy); ctx.restore()
    }
    ctx.restore()
  }
  ctx.restore()
}

/**
 * Build the paused intro timeline.
 * els: { canvas, box (poster box), content, footer, buttons[], ui[], nav, light, overlay, poster[] }
 * images: layer name -> HTMLImageElement
 */
export function createIntro({ els, images, onDone }) {
  const ultrawide = window.matchMedia(ULTRAWIDE_QUERY).matches
  const pieces = ultrawide ? PIECES_ULTRAWIDE : PIECES_DEFAULT
  const order = [...pieces, ['logoHole', -13435], ['viLogo', -13435], ['gtaLogo', -15853]]
  const layers = order.map(([name, z]) => new Layer(name, z))
  const imgs = order.map(([name]) => images[name])
  const [hole, vi, gta] = layers.slice(9)
  const shards = layers.slice(0, 9)
  const stage = { camera: 1, clip: 0, boxW: 0, boxH: 0, useClip: false }
  const canvas = els.canvas
  const ctx = canvas.getContext('2d')
  const offCanvas = document.createElement('canvas')
  const off = { canvas: offCanvas, ctx: offCanvas.getContext('2d') }
  off.ctx.imageSmoothingEnabled = false

  function measure() {
    const dpr = window.devicePixelRatio || 1
    canvas.width = canvas.clientWidth * dpr
    canvas.height = canvas.clientHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    stage.boxW = els.box.offsetWidth
    stage.boxH = els.box.offsetHeight
    // object-fit: cover, the same fit as the poster image
    stage.camera = Math.max(stage.boxW / imgs[0].naturalWidth, stage.boxH / imgs[0].naturalHeight)
    // Only needed when the poster box crops the art (portrait phones, ultrawide).
    stage.useClip = Math.abs(stage.boxW / stage.boxH - imgs[0].naturalWidth / imgs[0].naturalHeight) > 0.01
  }
  const render = () => draw({ ctx, canvas, layers, images: imgs, stage, off })

  const t = gsap.timeline({ paused: true, defaults: { duration: ENTER, ease: 'power3.inOut' }, onUpdate: render })

  layers.forEach((L, i) => {
    L.zIndex = i
    L.alpha = i === 11 ? 1 : 0
    t.from(L, { z: L.startZ }, 0)
    if (i < 9) {
      t.set(L, { alpha: 0.5 }, SHARD_FADE_IN_DELAY)
      t.from(L, { reveal: 1, ease: REVEAL_EASE, duration: ENTER - pieces[i][2] }, pieces[i][2])
    }
  })
  t.to(vi, { alpha: 1, duration: 0.5571428571428572, ease: 'none' }, 1.6714285714285717)
  t.fromTo(vi, { shadowColor: '#FFACFD', shadowOpacity: 0, shadowBlur: 18 }, { shadowOpacity: 1, shadowBlur: 108, duration: 0.9285714285714284, ease: 'none' }, 2.0428571428571427)
  t.from(gta, { mask: 0, duration: ultrawide ? 1.4857142857142858 : 2.1357142857142857, ease: 'power1.out' }, 1.6714285714285717)
  t.fromTo(gta, { shadowColor: '#FFD398', shadowOpacity: 0, shadowBlur: 15 }, { shadowOpacity: 1, duration: 0.5571428571428572, ease: 'none' }, 2.4699999999999998)
  t.to(hole, { alpha: 1, duration: 0.4642857142857143, ease: 'sine.inOut' }, 2.4142857142857146)
  t.to([vi, gta], { shadowOpacity: 0, duration: 1.1142857142857143, ease: 'power2.in' }, 3.0271428571428567)
  t.addLabel('afterShardsLand', ENTER)
  t.to(shards, { alpha: 1, duration: 1.1142857142857143, ease: 'sine.inOut' }, 'afterShardsLand')

  // Canvas clip eases to the poster box while the pieces land (same curve as their depth).
  t.fromTo(stage, { clip: 0 }, { clip: 1 }, 0)

  // The page around it (also the live site's values).
  const w = (190 / TOTAL_FRAMES) * ENTER
  const j = (81 / TOTAL_FRAMES) * ENTER
  t.to(els.footer, { autoAlpha: 1, duration: 0 }, 0)
  t.from(els.content, { scale: 1.4286, duration: w, ease: 'power2.inOut' }, 0)
  t.from(els.content, { autoAlpha: 0, duration: ENTER / 2, ease: 'power1.in' }, 0)
  t.addLabel('button', ENTER)
  t.fromTo(els.buttons, { autoAlpha: 0 }, { autoAlpha: 1, duration: (42 / TOTAL_FRAMES) * ENTER, ease: 'power1.in' }, 'button')
  t.addLabel('heroUI', ENTER)
  t.fromTo(els.ui, { autoAlpha: 0 }, { autoAlpha: 1, duration: j, ease: 'power1.inOut' }, 'heroUI')
  t.fromTo(els.nav, { autoAlpha: 0 }, { autoAlpha: 1, duration: j, ease: 'power1.inOut' }, 'heroUI')
  if (els.light) t.fromTo(els.light, { opacity: 0 }, { opacity: 0.5, duration: j, ease: 'power1.inOut' }, 'heroUI')
  t.from(els.overlay, { background: DARK, duration: ENTER - SHARD_FADE_IN_DELAY, ease: 'none' }, SHARD_FADE_IN_DELAY)
  t.call(() => {
    gsap.to(els.poster, {
      autoAlpha: 1, duration: 0.5, ease: 'sine.inOut',
      onComplete: () => { gsap.set(canvas, { opacity: 0, display: 'none' }); onDone?.() },
    })
  })

  measure()
  render()
  return {
    timeline: t,
    play: () => { measure(); return t.play() },
    remeasure: () => { measure(); render() },
    // Jump to the finished state (resize, reduced motion, skipping).
    finish: () => {
      t.progress(1, true)
      gsap.killTweensOf(els.poster)
      gsap.set(els.poster, { autoAlpha: 1 })
      gsap.set(canvas, { opacity: 0, display: 'none' })
      onDone?.()
    },
  }
}

// What to hide/show before the timeline exists.
export const INTRO_DARK = DARK
