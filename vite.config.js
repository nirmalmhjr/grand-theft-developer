import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import rehypeSlug from 'rehype-slug'
import rehypeShiki from '@shikijs/rehype'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

const root = import.meta.dirname
// Pages besides the home page: each is <name>/index.html. Blog posts are src/posts/<slug>.mdx and share
// blog/index.html, which reads the slug from the URL.
const PAGES = ['projects', 'about', 'blog']
const POSTS = readdirSync(resolve(root, 'src/posts')).filter((f) => f.endsWith('.mdx')).map((f) => f.slice(0, -4))

// Vite's dev and preview servers would answer /projects (no slash) with the home page, and know nothing of
// /blog/<slug>/: send the first to /projects/, serve blog/index.html for the second. In the build, every post
// gets its own copy of blog/index.html (with its title and description), so static hosts serve it as is.
const pages = () => {
  const route = (req, res, next) => {
    const [path, query] = req.url.split('?')
    const q = query ? `?${query}` : ''
    if (PAGES.includes(path.slice(1)) || /^\/blog\/[a-z0-9-]+$/.test(path)) {
      res.statusCode = 301
      res.setHeader('Location', `${path}/${q}`)
      return res.end()
    }
    if (/^\/blog\/[a-z0-9-]+\/$/.test(path)) req.url = `/blog/index.html${q}`
    next()
  }
  return {
    name: 'pages',
    configureServer: (server) => { server.middlewares.use(route) },
    configurePreviewServer: (server) => { server.middlewares.use(route) },
    closeBundle() {
      const out = resolve(root, 'dist/blog')
      let html
      try { html = readFileSync(resolve(out, 'index.html'), 'utf8') } catch { return }
      const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      for (const slug of POSTS) {
        const src = readFileSync(resolve(root, `src/posts/${slug}.mdx`), 'utf8')
        const field = (k) => src.match(new RegExp(`^${k}: "(.*)"$`, 'm'))?.[1] ?? ''
        const page = html
          .replace(/<title>.*?<\/title>/, `<title>${esc(field('title'))} · Blog · Grand Theft Developer</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*/, `$1${esc(field('description'))} Fan-made GTA VI-style portfolio. Not affiliated with Rockstar Games.`)
        mkdirSync(resolve(out, slug), { recursive: true })
        writeFileSync(resolve(out, slug, 'index.html'), page)
      }
    },
  }
}

// Front matter of a post file, plus `minutes` (reading time at 220 words a minute). Simple YAML only:
// `key: "string"`, `key: [..]` (JSON), `key: true|false`.
const readFrontmatter = (src) => {
  const [, yaml = '', body = ''] = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || []
  const fm = {}
  for (const line of yaml.split('\n')) {
    const m = line.match(/^(\w+):\s*(.*)$/)
    if (m) fm[m[1]] = JSON.parse(m[2])
  }
  fm.minutes = Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220))
  return fm
}

// `virtual:posts`: [{ slug, ...frontmatter }] for every src/posts/*.mdx, without the bodies, so the home
// page's blog shelf and the blog listing don't load the articles.
const postsIndex = () => ({
  name: 'posts-index',
  resolveId: (id) => (id === 'virtual:posts' ? '\0virtual:posts' : null),
  load(id) {
    if (id !== '\0virtual:posts') return null
    const dir = resolve(root, 'src/posts')
    const list = readdirSync(dir).filter((f) => f.endsWith('.mdx')).map((f) => {
      this.addWatchFile(resolve(dir, f))
      return { slug: f.slice(0, -4), ...readFrontmatter(readFileSync(resolve(dir, f), 'utf8')) }
    })
    return `export default ${JSON.stringify(list)}`
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    pages(),
    postsIndex(),
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkGfm, remarkFrontmatter],
        rehypePlugins: [rehypeSlug, [rehypeShiki, { theme: 'tokyo-night' }]],
      }),
    },
    react({ include: /\.(jsx|js|mdx)$/ }),
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: Object.fromEntries([
        ['main', resolve(root, 'index.html')],
        ...PAGES.map((p) => [p, resolve(root, `${p}/index.html`)]),
      ]),
    },
  },
})
