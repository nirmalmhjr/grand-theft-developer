import { BLOG } from '../content.js'
import { POSTS } from '../lib/posts.js'
import Carousel from './Carousel.jsx'
import Shelf, { ShelfHeader } from './Shelf.jsx'
import './blog.css'

// Live "Featured News": three post cards in a row from 768px, a swipeable row with a pager on phones.
// Shows the three newest posts (src/posts).
export default function Blog() {
  return (
    <Shelf className="blog" id="blog-title">
      <ShelfHeader id="blog-title" title={BLOG.title} linkLabel={BLOG.linkLabel} href={BLOG.link} tone="pink" />
      <Carousel
        off={768}
        className="blog-car"
        label="Posts"
        items={POSTS.slice(0, 3).map((p) => (
          <a className="post" href={p.link}>
            <img className="post-img" src={p.cover} alt="" width="1672" height="1045" loading="lazy" draggable="false" />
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
