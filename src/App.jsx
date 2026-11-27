import { useCallback, useEffect, useRef, useState } from 'react'
import Background from './components/Background.jsx'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import MeetDeveloper from './components/MeetDeveloper.jsx'
import Services from './components/Services.jsx'
import Kathmandu from './components/Kathmandu.jsx'
import Highlights from './components/Highlights.jsx'
import Clients from './components/Clients.jsx'
import Blog from './components/Blog.jsx'
import Footer from './components/Footer.jsx'
import Career from './components/Career.jsx'
import Contact from './components/Contact.jsx'
import { startSmoothScroll, stopSmoothScroll, ScrollTrigger, reducedMotion } from './lib/scroll.js'
import { loadHeroAssets } from './lib/heroAssets.js'
import { releaseMedia } from './lib/release.js'

// The live site gives up on the intro after 15s of loading and shows the page anyway.
const LOAD_TIMEOUT = 15000

export default function App() {
  const hero = useRef(null)
  const navRef = useRef(null)
  const lightRef = useRef(null)
  const overlayRef = useRef(null)
  const assets = useRef(null)
  const [ready, setReady] = useState(false) // fonts and images loaded
  const [loaderGone, setLoaderGone] = useState(false)
  const [intro, setIntro] = useState('pending') // pending -> playing -> done

  // Scroll stays locked until the intro has finished.
  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', intro !== 'done')
  }, [intro])

  // Smooth scrolling starts once the intro has handed scroll back.
  useEffect(() => {
    if (intro !== 'done') return
    // Reduced motion shows the videos' posters only: skip straight to the last stage.
    releaseMedia(reducedMotion() ? 'city' : 'videos')
    startSmoothScroll()
    ScrollTrigger.refresh()
    return stopSmoothScroll
  }, [intro])

  // Deviation from the live site, which keeps scroll locked for the whole intro (~4.6 s after the loader): a
  // swipe, wheel turn or scroll key during it jumps to its last frame and hands scroll over at once. The first
  // thing a phone visitor does is swipe, and a page that ignores it reads as slow.
  useEffect(() => {
    if (intro !== 'playing') return
    const KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' ', 'End', 'Home'])
    const skip = (e) => {
      if (e.type === 'keydown' && !KEYS.has(e.key)) return
      hero.current?.skip()
    }
    const opts = { passive: true }
    window.addEventListener('wheel', skip, opts)
    window.addEventListener('touchmove', skip, opts)
    window.addEventListener('keydown', skip)
    return () => {
      window.removeEventListener('wheel', skip, opts)
      window.removeEventListener('touchmove', skip, opts)
      window.removeEventListener('keydown', skip)
    }
  }, [intro])

  // Images and fonts change section heights: re-measure every trigger once the page has fully loaded.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  useEffect(() => {
    let timer
    const proceed = (value) => {
      clearTimeout(timer)
      assets.current = value
      setReady(true)
    }
    loadHeroAssets().then(proceed, () => proceed(null))
    timer = setTimeout(() => proceed(null), LOAD_TIMEOUT)
    return () => clearTimeout(timer)
  }, [])

  // Called by the loader the moment it starts to fade: the intro plays behind it.
  const onFadeout = useCallback(() => {
    releaseMedia('images')
    setIntro('playing')
    hero.current.play(assets.current)
  }, [])
  const onLoaderDone = useCallback(() => setLoaderGone(true), [])

  return (
    <div className="page" data-intro={intro}>
      <Background lightRef={lightRef} overlayRef={overlayRef} />
      <Navbar ref={navRef} />
      <main>
        <Hero ref={hero} navRef={navRef} lightRef={lightRef} overlayRef={overlayRef} onIntroDone={() => setIntro('done')} introDone={intro === 'done'} />
        <MeetDeveloper lightRef={lightRef} />
        <Services lightRef={lightRef} />
        <Kathmandu lightRef={lightRef} />
        <Highlights />
        <Career />
        {/* <Clients /> */}
        <Blog />
        <Contact />
      </main>
      <Footer />
      {!loaderGone && <Loader ready={ready} onFadeout={onFadeout} onDone={onLoaderDone} />}
    </div>
  )
}
