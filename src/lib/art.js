// Every picture the Meet the Developer and Services sections use (all cut to size in src/assets/site).
const files = import.meta.glob('../assets/site/{meet-the-developer,services}/*.avif', { eager: true, query: '?url', import: 'default' })
const url = (path) => files[`../assets/site/${path}`]

export const MEET_ART = {
  scene: url('meet-the-developer/scene.avif'),
  featured: { desktop: url('meet-the-developer/featured-desktop.avif'), mobile: url('meet-the-developer/featured-mobile.avif') },
  projects: [
    { desktop: url('meet-the-developer/card-1.avif') },
    { desktop: url('meet-the-developer/card-2.avif') },
    { desktop: url('meet-the-developer/card-3.avif') },
  ],
}

export const SERVICES_ART = {
  tall: { desktop: url('services/card-tall-desktop.avif'), mobile: url('services/card-tall-mobile.avif') },
  short: { desktop: url('services/card-short.avif') },
}
