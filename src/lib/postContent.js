// Post bodies (compiled MDX components) by slug, for the blog page only.
const bodies = import.meta.glob('../posts/*.mdx', { eager: true, import: 'default' })

export const postBody = (slug) => bodies[`../posts/${slug}.mdx`]
