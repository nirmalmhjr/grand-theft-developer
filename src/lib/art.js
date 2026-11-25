// Every picture the page's sections use (all cut to size in src/assets/site).
const files = import.meta.glob('../assets/site/{meet-the-developer,services,highlights,clients,blog,footer,projects}/*.avif', { eager: true, query: '?url', import: 'default' })
const url = (path) => files[`../assets/site/${path}`]

export const MEET_ART = {
  scene: url('meet-the-developer/scene.avif'),
  featured: { desktop: url('meet-the-developer/featured-desktop.avif'), mobile: url('meet-the-developer/featured-mobile.avif') },
  projects: ['plex-bit', 'paradise-hills', 'galli-maps'].map((a) => ({ desktop: url(`projects/${a}.avif`) })),
}

export const SERVICES_ART = {
  tall: { desktop: url('services/card-tall-desktop.avif'), mobile: url('services/card-tall-mobile.avif') },
  short: { desktop: url('services/card-short.avif') },
}

export const HIGHLIGHT_ART = {
  openToWork: { desktop: url('highlights/open-to-work.avif') },
  afterHours: { desktop: url('highlights/after-hours.avif') },
  theHeist: { desktop: url('highlights/the-heist.avif') },
  offTheClock: { desktop: url('highlights/off-the-clock.avif') },
}

export const CLIENT_ART = [{ desktop: url('clients/clients.avif') }, { desktop: url('clients/testimonial.avif') }]

export const BLOG_ART = [url('blog/post-1.avif'), url('blog/post-2.avif'), url('blog/post-3.avif')]

export const FOOTER_LOGO = url('footer/logo.avif')

// Project screenshots by name (src/assets/site/projects/<name>.avif), for the project cards and /projects.
export const projectArt = (name) => ({ desktop: url(`projects/${name}.avif`) })
