import list from 'virtual:posts'

// The blog posts: src/posts/<slug>.mdx, newest first. Only their frontmatter is read here (title, description,
// date, tags, project, draft, and `minutes`), from the `virtual:posts` module in vite.config.js; the post
// bodies load on the blog page (lib/postContent.js). Covers are src/assets/site/blog/<slug>.avif (cut by tools/cut-projects.py --out=blog).
const covers = import.meta.glob('../assets/site/blog/*.avif', { eager: true, query: '?url', import: 'default' })
// 1080-wide copies for the home page's small cards (tools/cut-variants.py).
const smallCovers = import.meta.glob('../assets/site/blog/sm/*.avif', { eager: true, query: '?url', import: 'default' })

const DATE = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const SHORT = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export const POSTS = list
  .map((fm) => {
    const { slug } = fm
    const date = new Date(`${fm.date}T00:00:00Z`)
    return {
      ...fm,
      link: `/blog/${slug}/`,
      cover: covers[`../assets/site/blog/${slug}.avif`],
      coverSmall: smallCovers[`../assets/site/blog/sm/${slug}.avif`],
      dateLabel: DATE.format(date),
      dateShort: SHORT.format(date),
      time: date,
    }
  })
  .filter((p) => !p.draft)
  .sort((a, b) => b.time - a.time)

export const TAGS = [...new Set(POSTS.flatMap((p) => p.tags))].sort()
