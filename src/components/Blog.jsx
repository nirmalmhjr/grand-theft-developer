import { BLOG } from '../content.js'
import { POSTS } from '../lib/posts.js'
import Carousel from './Carousel.jsx'
import { useReleased } from '../lib/release.js'
import Shelf, { ShelfHeader } from './Shelf.jsx'
import './blog.css'

// Live "Featured News": three post cards in a row from 768px, a swipeable row with a pager on phones.
// Shows the three newest posts (src/posts).
export default function Blog() {
  // Lazy until the scroll videos have arrived, then loaded outright so a fast flick never meets a blank picture
  // (home page load order, lib/release.js; other pages load them at once).
  const loading = useReleased('city') ? 'eager' : 'lazy'
  return (
    <Shelf className="blog" id="blog-title">
      <ShelfHeader id="blog-title" title={BLOG.title} linkLabel={BLOG.linkLabel} href={BLOG.link} tone="pink" />
      <Carousel
        off={768}
        className="blog-car"
        label="Posts"
        items={POSTS.slice(0, 3).map((p) => (
          <a className="post" href={p.link}>
            <img className="post-img" src={p.coverSmall || p.cover} srcSet={p.coverSmall && `${p.coverSmall} 1080w, ${p.cover} 1672w`} sizes="(min-width: 768px) 28vw, 86vw" alt="" width="1672" height="1045" loading={loading} decoding="async" draggable="false" />
            <span className="post-text">
              <span className="post-title">{p.title}</span>
              <time className="post-date" dateTime={p.date}>{p.dateLabel}</time>
            </span>
          </a>
        ))}
      />
    </Shelf>
  )
}
