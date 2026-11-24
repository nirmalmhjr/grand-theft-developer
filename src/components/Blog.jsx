import { BLOG } from '../content.js'
import { BLOG_ART } from '../lib/art.js'
import Carousel from './Carousel.jsx'
import Shelf, { ShelfHeader } from './Shelf.jsx'
import './blog.css'

// Live "Featured News": three post cards in a row from 768px, a swipeable row with a pager on phones.
export default function Blog() {
  return (
    <Shelf className="blog" id="blog-title">
      <ShelfHeader id="blog-title" title={BLOG.title} linkLabel={BLOG.linkLabel} href={BLOG.link} tone="pink" />
      <Carousel
        off={768}
        className="blog-car"
        label="Posts"
        items={BLOG.posts.map((p, i) => (
          <a className="post" href={p.link}>
            <img className="post-img" src={BLOG_ART[i]} alt="" width="1672" height="941" loading="lazy" draggable="false" />
            <span className="post-text">
              <span className="post-title">{p.title}</span>
              <time className="post-date">{p.date}</time>
            </span>
          </a>
        ))}
      />
    </Shelf>
  )
}
