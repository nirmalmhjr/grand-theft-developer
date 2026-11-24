// Every word on the page lives here, one object per section. Source of truth: CONTENT.md.

// Every link on the page. Samples: replace each `#` with your own URL.
export const LINKS = {
  home: '#top',
  hire: '#',
  watch: '#',
  ride: '#',
  aiBook: '#',
  basketball: '#',
  languageApp: '#',
  codeRescue: '#',
  startProject: '#',
}

export const DISCLAIMER = 'Fan-made GTA VI-style portfolio. Not affiliated with Rockstar Games.'

export const NAVBAR = {
  homeLabel: 'Grand Theft Developer, back to top',
  monogram: 'GTD',
  menuLabel: 'Open menu',
  pill: 'Hire Me',
}

export const HERO = {
  title: 'Grand Theft Developer',
  tagline: ['Full-stack developer', 'Booking spring 2027'],
  button: 'Hire Me',
  tags: ['React', 'Node.js', 'PostgreSQL'],
  disclaimer: DISCLAIMER,
}

export const MEET = {
  scene: { eyebrow: 'Watch', title: 'Meet the Developer', playLabel: 'Play' },
  featured: { eyebrow: 'Watch', title: 'Ride Along', button: 'Play', link: LINKS.ride },
  projects: [
    { eyebrow: 'AI', title: 'AI Book Assistant', link: LINKS.aiBook },
    { eyebrow: '3D Web', title: '3D Basketball Website', link: LINKS.basketball },
    { eyebrow: 'Mobile', title: 'React Native Language App', link: LINKS.languageApp },
  ],
}

export const SERVICES = {
  cards: [
    {
      title: 'Code Rescue',
      text: 'For existing teams: slow pages, flaky deploys or a codebase nobody wants to touch. I find the problems, fix them and leave it documented.',
      button: "See What's Included",
      link: LINKS.codeRescue,
    },
    {
      eyebrow: 'For new products',
      title: 'Full-Stack Builds',
      text: 'Product, API and database, designed and shipped end to end, from the first sketch to production. Typically six to ten weeks.',
      button: 'Start a Project',
      link: LINKS.startProject,
    },
  ],
}
