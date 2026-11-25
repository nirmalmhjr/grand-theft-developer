// Every word on the page lives here, one object per section. Source of truth: CONTENT.md.

// Every link on the page. Samples: replace each `#` with your own URL.
export const LINKS = {
  home: '#top',
  homePage: '/',
  projects: '/projects/',
  hire: '#',
  watch: '#',
  ride: '#',
  plexBit: 'https://pbinfosystems.com/',
  paradiseHills: 'https://paradisehills.pbinfosystems.com/',
  galliMaps: 'https://gallimaps.com/',
  luxe: 'https://luxe.pbinfosystems.com/',
  plexler: 'https://plexler.com/',
  sierra: 'https://www.sierraadventurer.com/',
  prabhu: 'https://prabhuadventure.com/',
  meromenu: 'https://www.meromenu.com/',
  devevents: 'https://devevents.nirmal-maharjan.com.np/',
  macbook: 'https://macbookm4.nirmal-maharjan.com.np/',
  zentry: 'https://zentry.nirmal-maharjan.com.np/',
  amazon: 'https://amazon.nirmal-maharjan.com.np/',
  rps: 'https://rps.nirmal-maharjan.com.np/',
  blackJack: 'https://black-jack.nirmal-maharjan.com.np/',
  beatbox: 'https://beatbox.nirmal-maharjan.com.np/',
  tenzies: 'https://tenzies.nirmal-maharjan.com.np/',
  netflix: 'https://netflix.nirmal-maharjan.com.np/',
  codeRescue: '#',
  startProject: '#',
  openToWork: '#',
  afterHours: '#',
  caseStudy: '#',
  about: '#',
  clients: '#',
  clientsAll: '#',
  review: '#',
  blog: '#',
  post1: '#',
  post2: '#',
  post3: '#',
  buildYourOwn: '#',
  github: '#',
  linkedin: '#',
  x: '#',
  youtube: '#',
  email: '#',
  resume: '#',
  privacy: '#',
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
  tagline: ['Frontend developer', 'Booking spring 2027'],
  button: 'Hire Me',
  tags: ['Next.js', 'React'],
  disclaimer: DISCLAIMER,
}

// Every project, for the home page's project row and the /projects page. `art` is the file name in
// src/assets/site/projects/ (cut by tools/cut-projects.py). Client work: `eyebrow` is the part I built.
const VISIT = 'Visit Site'
const DEMO = 'Live Demo'
const WORK = [
  {
    art: 'plex-bit', eyebrow: 'Website + CMS dashboard', title: 'Plex Bit Infosystems', status: 'Live', featured: true,
    text: 'The new website for an AI-first technology company. Every page is dynamic and managed through a custom CMS.',
    contribution: [{ label: 'Website frontend', value: 50, display: '~50%' }, { label: 'CMS admin dashboard', value: 100, display: '100%' }],
    tech: ['Next.js', 'TypeScript', 'TanStack Query', 'Tailwind CSS'], button: VISIT, link: LINKS.plexBit, url: 'pbinfosystems.com',
  },
  {
    art: 'paradise-hills', eyebrow: 'Website + admin dashboard', title: 'Paradise Hills Resort', status: 'Launching Soon', featured: true,
    text: 'The website for a nature retreat resort, with an availability search for bookings, rooms, events and a gallery, plus the admin dashboard that manages it all.',
    contribution: [{ label: 'Website frontend', value: 100, display: '100%' }, { label: 'Admin dashboard', value: 100, display: '100%' }],
    tech: ['Next.js', 'TypeScript', 'TanStack Query', 'Tailwind CSS'], button: 'View Preview', link: LINKS.paradiseHills, url: 'paradisehills.pbinfosystems.com',
  },
  {
    art: 'galli-maps', eyebrow: 'Website + admin dashboard', title: 'Galli Maps', status: 'Live',
    text: 'A Nepali maps and navigation platform: its public website, the internal dashboard that manages it, and modules for the Nepal Dairy Project.',
    tech: ['React', 'Next.js', 'Tailwind CSS'], button: VISIT, link: LINKS.galliMaps,
  },
  {
    art: 'luxe', eyebrow: 'Account, orders, search and more', title: 'Luxe', status: 'In Progress',
    text: 'A multi-vendor e-commerce platform in development. I built account and order pages, product search, the blog, and brand and sale pages.',
    tech: ['Next.js', 'TypeScript', 'TanStack Query', 'Tailwind CSS'], button: 'View Work in Progress', link: LINKS.luxe,
  },
  {
    art: 'plexler', eyebrow: 'Landing page redesign', title: 'Plexler', status: 'Live',
    text: 'An AI-powered learning platform for schools, colleges, coaching centers and consultancies in Nepal.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'], button: VISIT, link: LINKS.plexler,
  },
  {
    art: 'sierra', eyebrow: 'Landing page redesign', title: 'Sierra Adventurer', status: 'Live',
    text: 'A Nepal travel company offering guided treks, tours and adventures across the Himalayas.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'], button: VISIT, link: LINKS.sierra,
  },
  {
    art: 'prabhu', eyebrow: 'Landing page + inner pages', title: 'Prabhu Adventure', status: 'Live',
    text: 'Expert-guided Himalayan treks and travel packages, with trek search, destinations and reviews.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'], button: VISIT, link: LINKS.prabhu,
  },
  {
    art: 'meromenu', eyebrow: 'Rebuilt most of the app in Vue 3', title: 'meromenu.com', status: 'Live',
    text: 'A restaurant management system. I rebuilt most of the app in Vue 3 on my own: inventory, credit, reports, ordering and the dashboard.',
    tech: ['Vue 3', 'Nuxt 3'], button: VISIT, link: LINKS.meromenu,
  },
]

export const PROJECTS = {
  // Strip under the home page's project row.
  more: {
    title: 'More projects',
    text: 'on the projects page: the rest of my client work, things I built to learn, and the small apps where I started.',
    button: 'View All Projects',
    link: LINKS.projects,
    previews: ['luxe', 'sierra', 'prabhu', 'meromenu', 'devevents'],
  },
  page: {
    eyebrow: 'Projects',
    title: "Everything I've Built",
    text: 'Client work from my jobs, projects I built to learn new tools, and the small apps where it all started.',
    hint: 'Hover a site to scroll through it',
    back: 'Back to Home',
  },
  shotHint: 'Hover to scroll',
  featuredLabel: 'Featured',
  contributionLabel: 'My contribution',
  work: {
    id: 'client-work', chip: 'Client work', eyebrow: 'Client Work', title: 'Work From My Jobs',
    text: 'Each card says exactly which part I built.',
    items: WORK,
    more: { title: 'More client work', text: "A few more client projects I've built are waiting to launch. They'll appear here once they're live.", status: 'Launching Soon' },
  },
  learning: {
    id: 'learning-builds', chip: 'Learning builds', eyebrow: 'Learning Builds', title: 'Things I Built to Learn',
    text: 'Personal projects and clones where I practised new tools on my own time.',
    learnedLabel: 'Learned',
    items: [
      { art: 'devevents', eyebrow: 'Personal build', title: 'DevEvents', text: 'A developer event listing platform with dynamic routing and API integration.', learned: 'Full-stack Next.js: dynamic routes, API routes and MongoDB.', tech: ['Next.js', 'Tailwind CSS', 'MongoDB'], button: DEMO, link: LINKS.devevents },
      { art: 'macbook', eyebrow: 'Personal build', title: 'MacBook M4 Clone', text: 'An Apple-style product page with animations that play as you scroll.', learned: 'Scroll-triggered animation with GSAP and ScrollTrigger.', tech: ['React', 'Tailwind CSS', 'GSAP'], button: DEMO, link: LINKS.macbook },
      { art: 'zentry', eyebrow: 'Personal build', title: 'Zentry Clone', text: 'A futuristic gaming landing page with an immersive layout and motion.', learned: 'Complex, layered layouts and motion that stays smooth.', tech: ['React', 'Tailwind CSS'], button: DEMO, link: LINKS.zentry },
      { art: 'amazon', eyebrow: 'Personal build', title: 'Amazon Clone', text: 'An e-commerce storefront inspired by Amazon, built with Next.js.', learned: 'Full-stack e-commerce: auth, cart and checkout with Stripe, backed by a MongoDB product catalog.', tech: ['Next.js', 'MongoDB', 'Stripe', 'NextAuth', 'Tailwind CSS'], button: DEMO, link: LINKS.amazon },
    ],
  },
  steps: {
    id: 'first-steps', chip: 'First steps', eyebrow: 'Where It Started', title: 'The Small Steps First',
    text: 'Before my first job, I taught myself by building small things: first in plain JavaScript, then React and Vue. Simple apps, each one a step.',
    stepLabel: 'Step',
    button: 'Open App',
    items: [
      {
        title: 'Plain JavaScript', note: 'No framework yet. Just the DOM, events and a bit of game logic.',
        builds: [
          { art: 'rps', title: 'Rock Paper Scissors', eyebrow: 'JavaScript', text: 'Functions, conditionals and updating the page from code.', link: LINKS.rps },
          { art: 'black-jack', title: 'Blackjack', eyebrow: 'JavaScript', text: 'Keeping game state in arrays, and playing sounds.', link: LINKS.blackJack },
          { art: 'beatbox', title: 'Beat Box', eyebrow: 'JavaScript', text: 'Classes, keyboard events and the Audio API.', link: LINKS.beatbox },
        ],
      },
      {
        title: 'React, then Vue', note: 'Learning to think in components and state.',
        builds: [
          { art: 'tenzies', title: 'Tenzies', eyebrow: 'React', text: 'Components, useState, and effects for the timer.', link: LINKS.tenzies },
          { art: 'netflix', title: 'Netflix Clone', eyebrow: 'Vue 3', text: 'Vue components, shared state with Pinia, and carousels.', link: LINKS.netflix },
        ],
      },
    ],
    firstJob: { date: 'Nov 2023', title: 'First Job', text: 'Frontend Intern at Miracle Yard.' },
  },
  contact: {
    eyebrow: 'Open to Work', title: "Like What You See? Let's Talk.",
    text: 'Available for freelance and contract work, remote or on site in Kathmandu.',
    button: 'Hire Me', link: LINKS.hire,
  },
}

export const MEET = {
  scene: { eyebrow: 'Watch', title: 'Meet the Developer', playLabel: 'Play' },
  featured: { eyebrow: 'Watch', title: 'Ride Along', button: 'Play', link: LINKS.ride },
  // The project row: three entries from the client work list (by `art` name), tech shortened to three.
  projects: ['plex-bit', 'paradise-hills', 'galli-maps'].map((a) => {
    const p = WORK.find((w) => w.art === a)
    return { ...p, tech: p.tech.slice(0, 3) }
  }),
  hint: 'Hover to scroll',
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
  eyebrow: 'Frontend Development',
  title: 'Modern Web Experiences',
  text: 'I build responsive, user-friendly web applications using React, Next.js, and TypeScript, turning ideas and designs into reliable, production-ready interfaces.',
  button: 'Let’s Work Together',

      link: LINKS.startProject,
    },
  ],
}

export const KATHMANDU = {
  title: 'Kathmandu, Nepal.',
  bio: "I'm Nirmal, a frontend developer with two years building products for startups, agencies and teams that need to ship fast without breaking things. I build and ship production websites, landing pages and CMS dashboards for real clients.\n\n Before code, I spent eight years in finance and pharma sales, so I'm at home with clients, deadlines and the business side of a product. I care about code the next developer will thank me for.",
}

// Text alternates left and right, so each sits where its art leaves room.
export const HIGHLIGHTS = {
  cards: [
    // { eyebrow: 'Status', title: 'Open to Work', text: 'Available for freelance and contract work from spring 2027, remote or on site in Kathmandu.', button: 'Hire Me', link: LINKS.openToWork },
    {
  eyebrow: 'Availability',
  title: 'Open to Opportunities',
  text: 'Currently available for full-time, freelance, and contract opportunities. Open to remote work and on-site roles in Kathmandu.',
  button: 'Get in Touch',
  link: LINKS.openToWork,
},
    // { eyebrow: 'Community', title: 'After Hours', text: "When the deploy's done, I'm out with Kathmandu's dev crowd: meetups, talks and the occasional late-night hackathon.", button: 'View All', link: LINKS.afterHours },
    {
  eyebrow: 'Beyond Work',
  title: 'Always Exploring',
  text: "Outside client work, I enjoy exploring new frontend technologies, experimenting with UI ideas, and building small projects that help me learn something new.",
  button: 'View Projects',
  link: LINKS.afterHours,
},
    { eyebrow: 'Case Study', title: 'The Heist: Shipped in Six Weeks', text: "How I rebuilt a booking platform's checkout and cut drop-offs by 31%.", button: 'Read the Case Study', link: LINKS.caseStudy },
   {
  eyebrow: 'Personal',
  title: 'A Little About Me',
  text: "Beyond development, I enjoy exploring design ideas, learning new technologies, and finding inspiration in the little details that make digital experiences better.",
  button: 'More About Me',
  link: LINKS.about,
}
  ],
}

export const CLIENTS = {
  title: 'Clients',
  linkLabel: 'View All',
  link: LINKS.clients,
  cards: [
    { eyebrow: 'Sample Clients', title: 'Startups, Agencies and Product Teams', button: 'See All Clients', link: LINKS.clientsAll },
    { eyebrow: 'Sample Review', title: '\u201cIncredibly fast, detail-oriented, and easy to work with.\u201d', button: 'Read the Review', link: LINKS.review },
  ],
}

export const BLOG = {
  title: 'Blog',
  linkLabel: 'View all',
  link: LINKS.blog,
  posts: [
    { title: '700 AI Agents Escaped and Became Hackers', date: 'November 3, 2026', link: LINKS.post1 },
    { title: 'Agentic Engineering in 2026', date: 'October 21, 2026', link: LINKS.post2 },
    { title: 'Think System Design & Architecture', date: 'October 8, 2026', link: LINKS.post3 },
  ],
}

export const FOOTER = {
  logoLabel: 'Grand Theft Developer',
  pill: { title: 'Build Your Own', text: "Want a portfolio like this? Here's how it was built, step by step.", link: LINKS.buildYourOwn },
  socials: [
    { label: 'GitHub', link: LINKS.github },
    { label: 'LinkedIn', link: LINKS.linkedin },
    { label: 'X', link: LINKS.x },
    { label: 'YouTube', link: LINKS.youtube },
  ],
  links: [
    { label: 'Email', link: LINKS.email },
    { label: 'R\u00e9sum\u00e9', link: LINKS.resume },
    { label: 'Privacy', link: LINKS.privacy },
  ],
  badge: { title: 'Rated D for Developer', text: 'Clean Code, Mild Refactoring, Frequent Coffee.', link: LINKS.about },
  copyright: '\u00a9 2026 Grand Theft Developer.',
  disclaimer: DISCLAIMER,
}
