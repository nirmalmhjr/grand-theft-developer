import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Vite's dev and preview servers would answer /projects (no slash) with the home page: send it to /projects/.
// Static hosts serve projects/index.html for /projects themselves.
const projectsSlash = () => {
  const redirect = (req, res, next) => {
    const [path, query] = req.url.split('?')
    if (path !== '/projects') return next()
    res.statusCode = 301
    res.setHeader('Location', `/projects/${query ? `?${query}` : ''}`)
    res.end()
  }
  return {
    name: 'projects-slash',
    configureServer: (server) => { server.middlewares.use(redirect) },
    configurePreviewServer: (server) => { server.middlewares.use(redirect) },
  }
}

// Two pages: the home page (index.html) and /projects/ (projects/index.html).
// https://vite.dev/config/
export default defineConfig({
  plugins: [projectsSlash(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        projects: resolve(import.meta.dirname, 'projects/index.html'),
      },
    },
  },
})
