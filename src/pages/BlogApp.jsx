import { createElement, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { BLOG_PAGE, LINKS, PROJECTS } from '../content.js'
import { POSTS, TAGS } from '../lib/posts.js'
import { postBody } from '../lib/postContent.js'
import { reducedMotion, scrollToElement } from '../lib/scroll.js'
import { useCardMotion } from '../components/Card.jsx'
import PageShell, { NAV_ROOM } from '../components/PageShell.jsx'
import '../components/kit.css'
import './projects.css'
import './blog-page.css'

const ARROW = 'M4 12h14m0 0-5-5m5 5-5 5'
const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

// Fades and lifts the element's direct children in, one after another (at once, or when scrolled into view).
function useReveal(ref, { immediate = false, deps = [] } = {}) {
  useEffect(() => {
    if (reducedMotion() || !ref.current) return
    const ctx = gsap.context(() => {
      gsap.from(ref.current.children, {
        y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.08, delay: immediate ? 0.15 : 0,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 85%', once: true },
      })
    }, ref)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, immediate, ...deps])
}

const Meta = ({ post }) => (
  <span className="bl-meta">
    <time dateTime={post.date}>{post.dateShort}</time>
    <span aria-hidden="true">·</span>
    <span>{post.minutes} {BLOG_PAGE.minutes}</span>
  </span>
)

const Tags = ({ tags }) => (
  <ul className="kit-chips bl-tags" aria-label="Tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>
)

function PostCard({ post, featured }) {
  const root = useRef(null)
  useCardMotion(root)
  return (
    <a className={`bl-card${featured ? ' bl-card--featured' : ''}`} href={post.link} ref={root}>
      <span className="bl-cover">
        <img src={post.cover} alt="" width="1672" height="1045" loading={featured ? 'eager' : 'lazy'} draggable="false" />
        {featured && <span className="bl-latest">{BLOG_PAGE.latest}</span>}
      </span>
      <span className="bl-card-text">
        <Meta post={post} />
        <span className="bl-card-title">{post.title}</span>
        <span className="bl-card-desc">{post.description}</span>
        <Tags tags={post.tags} />
        <span className="card-btn bl-btn">{BLOG_PAGE.read}<Icon d={ARROW} /></span>
      </span>
    </a>
  )
}

function BackLink({ href, label }) {
  return (
    <a className="pj-back" href={href}>
      <span className="pj-back-arrow"><Icon d={ARROW} /></span>{label}
    </a>
  )
}

// /blog/: header, tag filter (kept in ?tag=), the newest post wide, the rest in a grid.
function Listing() {
  const head = useRef(null)
  const grid = useRef(null)
  const [tag, setTag] = useState(() => new URLSearchParams(location.search).get('tag') || '')
  useReveal(head, { immediate: true })
  useReveal(grid, { deps: [tag] })

  const shown = tag ? POSTS.filter((p) => p.tags.includes(tag)) : POSTS
  const pick = (t) => {
    setTag(t)
    const url = new URL(location.href)
    if (t) url.searchParams.set('tag', t)
    else url.searchParams.delete('tag')
    history.replaceState(null, '', url)
  }
  const [first, ...rest] = shown

  return (
    <>
      <header className="pj-head" ref={head}>
        <BackLink href={LINKS.homePage} label={BLOG_PAGE.back} />
        <p className="pj-eyebrow">{BLOG_PAGE.eyebrow}</p>
        <h1 className="pj-title">{BLOG_PAGE.title}</h1>
        <p className="pj-lead">{BLOG_PAGE.text}</p>
        <div className="pj-chips" role="group" aria-label={BLOG_PAGE.filterLabel}>
          {['', ...TAGS].map((t) => (
            <button key={t || 'all'} type="button" className="pj-chip bl-chip" aria-pressed={tag === t} onClick={() => pick(t)}>
              {t || BLOG_PAGE.all}<span>{t ? POSTS.filter((p) => p.tags.includes(t)).length : POSTS.length}</span>
            </button>
          ))}
        </div>
      </header>
      <section className="bl-list" aria-label="Posts" ref={grid} key={tag}>
        {first && <PostCard post={first} featured />}
        {rest.length > 0 && (
          <ul className="bl-grid">
            {rest.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
          </ul>
        )}
      </section>
    </>
  )
}

// Contents list from the article's h2s (ids from rehype-slug); the one being read is highlighted.
function Toc({ body }) {
  const [items, setItems] = useState([])
  const [active, setActive] = useState('')
  useEffect(() => {
    const heads = [...body.current.querySelectorAll('h2[id]')]
    const frame = requestAnimationFrame(() => setItems(heads.map((h) => ({ id: h.id, text: h.textContent }))))
    const onScroll = () => {
      let current = heads[0]?.id || ''
      for (const h of heads) if (h.getBoundingClientRect().top < window.innerHeight * 0.3) current = h.id
      setActive(current)
    }
    requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [body])
  if (!items.length) return null
  return (
    <nav className="bl-toc" aria-label="On this page">
      <p className="bl-toc-title">On this page</p>
      <ol>
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`} aria-current={active === it.id ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); scrollToElement(document.getElementById(it.id), NAV_ROOM); history.replaceState(null, '', `#${it.id}`) }}
            >{it.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

// Reading progress: a thin gradient bar under the navbar that fills as the article scrolls past.
function Progress({ target }) {
  const bar = useRef(null)
  useEffect(() => {
    const update = () => {
      const r = target.current.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.5 - r.top) / r.height))
      bar.current.style.transform = `scaleX(${p})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [target])
  return <span className="bl-progress" aria-hidden="true"><span ref={bar} /></span>
}

// /blog/<slug>/: title block over the cover, the article with its contents list, then the other posts.
function Article({ post }) {
  const head = useRef(null)
  const body = useRef(null)
  const article = useRef(null)
  const more = useRef(null)
  useReveal(head, { immediate: true })
  useReveal(more)
  const project = PROJECTS.work.items.find((w) => w.art === post.project)
  const others = POSTS.filter((p) => p.slug !== post.slug)

  useEffect(() => {
    document.title = `${post.title} · Blog · Grand Theft Developer`
  }, [post])

  return (
    <>
      <Progress target={article} />
      <header className="bl-post-head" ref={head}>
        <BackLink href={LINKS.blog} label={BLOG_PAGE.backToBlog} />
        <Tags tags={post.tags} />
        <h1 className="bl-post-title">{post.title}</h1>
        <p className="bl-post-desc">{post.description}</p>
        <p className="bl-post-meta">
          <Meta post={post} />
          {project && (
            <a className="bl-project" href={`${LINKS.projects}#client-work`}>
              {BLOG_PAGE.project}: <b>{project.title}</b>
            </a>
          )}
        </p>
        <span className="bl-post-cover"><img src={post.cover} alt="" width="1672" height="1045" draggable="false" /></span>
      </header>
      <div className="bl-article" ref={article}>
        <article className="bl-prose" ref={body}>
          {createElement(postBody(post.slug))}
        </article>
        <aside className="bl-aside"><Toc body={body} /></aside>
      </div>
      {others.length > 0 && (
        <section className="pj-sec bl-more" aria-labelledby="more-title">
          <h2 className="pj-sec-title" id="more-title">{BLOG_PAGE.more}</h2>
          <ul className="bl-grid" ref={more}>
            {others.slice(0, 3).map((p) => <li key={p.slug}><PostCard post={p} /></li>)}
          </ul>
        </section>
      )}
    </>
  )
}

function NotFound() {
  const { notFound } = BLOG_PAGE
  return (
    <header className="pj-head bl-missing">
      <p className="pj-eyebrow">404</p>
      <h1 className="pj-title">{notFound.title}</h1>
      <p className="pj-lead">{notFound.text}</p>
      <div className="kit-actions"><a className="kit-btn" href={LINKS.blog}>{notFound.button}<Icon d={ARROW} /></a></div>
    </header>
  )
}

export default function BlogApp() {
  const slug = useMemo(() => location.pathname.match(/^\/blog\/([a-z0-9-]+)\/?$/)?.[1], [])
  const post = slug && POSTS.find((p) => p.slug === slug)
  return (
    <PageShell className="page--blog" mainClass={`pj bl${slug ? ' bl--post' : ''}`}>
      {!slug ? <Listing /> : post ? <Article post={post} /> : <NotFound />}
    </PageShell>
  )
}
