// Every word on the page lives here, one object per section. Source of truth: CONTENT.md.

// Every link on the site. Those still `#` are samples to replace.
export const LINKS = {
  home: '#top',
  homePage: '/',
  projects: '/projects/',
  about: '/about/',
  blog: '/blog/',
  // Every page has a contact block with id="contact" (Contact.jsx).
  hire: '#contact',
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
  vedicAshram: 'https://vedic.nirmal-maharjan.com.np/',
  rps: 'https://rps.nirmal-maharjan.com.np/',
  blackJack: 'https://black-jack.nirmal-maharjan.com.np/',
  beatbox: 'https://beatbox.nirmal-maharjan.com.np/',
  tenzies: 'https://tenzies.nirmal-maharjan.com.np/',
  netflix: 'https://netflix.nirmal-maharjan.com.np/',
  codeRescue: '/projects/#client-work',
  startProject: '#contact',
  openToWork: '#contact',
  afterHours: '/projects/',
  caseStudy: '/blog/vue-2-to-vue-3-migration/',
  clients: '#',
  clientsAll: '#',
  review: '#',
  buildYourOwn: '#',
  github: 'https://github.com/nirmalmhjr',
  linkedin: 'https://www.linkedin.com/in/nirmal-maharjan-513290a9/',
  email: 'mailto:nirmalmhjr@gmail.com',
  hireEmail: 'mailto:nirmalmhjr@gmail.com?subject=Frontend%20developer%20role',
  resume: '/Nirmal-Maharjan-Resume.pdf',
}

export const DISCLAIMER = 'Fan-made GTA VI-style portfolio. Not affiliated with Rockstar Games.'

export const NAVBAR = {
  homeLabel: 'Grand Theft Developer, back to top',
  monogram: 'GTD',
  menuLabel: 'Open menu',
  closeLabel: 'Close menu',
  pill: 'Hire Me',
  // The menu panel (opened by the menu icon). `page` marks the current page.
  menu: {
    label: 'Menu',
    links: [
      { label: 'Home', text: 'Back to the start', link: '/', page: '/' },
      { label: 'Projects', text: "Everything I've built", link: '/projects/', page: '/projects/' },
      { label: 'About', text: 'Character profile', link: '/about/', page: '/about/' },
      { label: 'Blog', text: 'Notes on React and the web', link: '/blog/', page: '/blog/' },
      { label: 'Contact', text: "Let's talk", link: '#contact' },
    ],
  },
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
      // A concept only: the ashram hasn't agreed to use it, so never present it as client work.
      { art: 'vedic-ashram', eyebrow: 'Concept redesign, frontend only', title: 'Vedic Ashram (concept)', text: "A concept redesign of a website for a yoga and Ayurveda ashram in Nepal, with retreats, teacher training, treks and booking pages. Not the ashram's official site.", learned: 'Organising a content-heavy site so visitors can find and book a program.', tech: ['Next.js', 'Tailwind CSS'], button: 'View concept', link: LINKS.vedicAshram },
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
      // The art has "Your Site Glows" painted in.
      title: 'Redesigns That Glow',
      text: 'I redesigned the landing pages for Plexler, Sierra Adventurer and Prabhu Adventure, and built reusable inner-page components so the rest of the site stays consistent.',
      button: 'See the Redesigns',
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

// Where I've worked, newest first. Shared by the home page's Career Mode and the about page.
const EXPERIENCE = [
  {
    role: 'Frontend Developer', company: 'Plex Bit Infosystems', start: 'Feb 2026', end: 'Present', current: true,
    highlights: [
      'Built the Paradise Hills Resort website and its admin dashboard (launching soon).',
      "Built the entire CMS admin dashboard that powers the company's new website, and about half of the site's frontend.",
      'On the Luxe multi-vendor e-commerce team, built the account and order pages, product search, blog, and brand, category and sale pages, and worked on checkout, Google sign-in and the wishlist.',
      'Redesigned the landing pages for Plexler (an AI learning platform), Sierra Adventurer and Prabhu Adventure, plus reusable inner-page components for Prabhu.',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Query'],
  },
  {
    role: 'Frontend Developer', company: 'Galli Maps', start: 'Dec 2024', end: 'Jun 2025',
    highlights: [
      'Built the redesigned public website for Galli Maps, a Nepali maps app with 200K+ downloads.',
      'Built the internal admin dashboard the team uses to manage the website, in React and Tailwind CSS.',
      'Built Product Management, Order Processing and Bulk Message modules for the Nepal Dairy Project in Next.js.',
      'Worked closely with the backend team to integrate REST APIs.',
    ],
    tech: ['React', 'Next.js', 'Tailwind CSS', 'REST APIs'],
  },
  {
    role: 'Frontend Developer', company: 'Miracle Yard', start: 'Jun 2024', end: 'Sep 2024',
    highlights: [
      'Took over the Vue 2 to Vue 3/Nuxt 3 migration of meromenu.com, a live restaurant management system, and rebuilt most of its pages on my own in my first year.',
      'Modernized the codebase for better performance and easier long-term maintenance.',
    ],
    tech: ['Vue 3', 'Nuxt 3'],
  },
  {
    role: 'Frontend Intern', company: 'Miracle Yard', start: 'Nov 2023', end: 'Feb 2024',
    highlights: [
      'Supported senior developers in the early stages of a Vue 2 to Vue 3 migration.',
      'Learned component structure, routing and Git workflows on internal projects.',
    ],
    tech: ['Vue', 'Nuxt', 'Git'],
  },
]

// The four numbers, each backed by the work on the site.
const STATS = [
  { value: '1.8+', unit: 'yrs', label: 'building production frontends' },
  { value: '8+', label: 'client projects built' },
  { value: '3', label: 'admin dashboards built end to end' },
  { value: '8', unit: 'yrs', label: 'client-facing work before code' },
]

// Home page: stats and the experience timeline, as missions.
export const CAREER = {
  id: 'career',
  eyebrow: 'Career Mode',
  title: 'Missions Completed',
  text: "Where I've worked and what I built there. Each mission lists the part that was mine.",
  stats: STATS,
  statsLabel: 'Stats',
  missionLabel: 'Mission',
  currentLabel: 'In Progress',
  doneLabel: 'Passed',
  jobs: EXPERIENCE,
  prequel: {
    label: 'Prequel · 2014–2022',
    title: 'Eight Years on the Business Side',
    text: 'Accounting, then pharma sales: clients, targets and deadlines, before a single line of code.',
  },
  button: 'Read the Full Story',
  link: LINKS.about,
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
    { eyebrow: 'Case Study', title: 'Meromenu: Vue 2 to Vue 3', text: 'How I took over a live restaurant platform and rebuilt most of it in Nuxt 3, in my first year as a developer.', button: 'Read the Case Study', link: LINKS.caseStudy },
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
    { eyebrow: 'Sample Review', title: '“Incredibly fast, detail-oriented, and easy to work with.”', button: 'Read the Review', link: LINKS.review },
  ],
}

// Home page blog shelf. The posts themselves (title, date, tags, text) are src/posts/<slug>.mdx; the shelf
// shows the newest three.
export const BLOG = {
  title: 'Blog',
  linkLabel: 'View all',
  link: LINKS.blog,
}

// /blog/ and /blog/<slug>/.
export const BLOG_PAGE = {
  eyebrow: 'Blog',
  title: 'Notes on React and the Web',
  text: 'What I learn while building with React, Next.js and TypeScript, written down so it sticks.',
  back: 'Back to Home',
  all: 'All',
  filterLabel: 'Filter posts by tag',
  read: 'Read Article',
  minutes: 'min read',
  latest: 'Latest',
  backToBlog: 'All Posts',
  more: 'Keep Reading',
  project: 'From the project',
  notFound: { title: 'Post Not Found', text: 'The link may be broken, or the post may have moved.', button: 'See All Posts' },
}

// /about/: a GTA-style character profile.
export const ABOUT = {
  page: {
    eyebrow: 'Character Profile',
    title: 'From Ledgers to Layouts.',
    text: "I'm Nirmal Maharjan, a frontend developer in Kathmandu, Nepal. I spent eight years in finance and pharma sales, then switched to code in 2023.",
    back: 'Back to Home',
    primary: 'Download Résumé',
    secondary: 'Get in Touch',
  },
  // The header's code card: my profile as a typed object (no photo). Rendered as TypeScript by AboutApp.jsx.
  code: {
    file: 'nirmal.ts',
    lang: 'TS',
    name: 'nirmal',
    type: 'Developer',
    fields: [
      { key: 'role', value: 'Frontend Developer' },
      { key: 'location', value: 'Kathmandu, Nepal' },
      { key: 'stack', value: ['Next.js', 'TypeScript'] },
      { key: 'builds', value: ['Company websites', 'Landing pages', 'CMS dashboards'], multiline: true },
      { key: 'previously', value: 'Finance & sales' },
      { key: 'speaks', value: ['Nepali', 'Newari', 'English', 'Hindi'], multiline: true },
      { key: 'offScreen', value: ['Futsal', 'Music'] },
      { key: 'openToWork', value: true, highlight: true },
    ],
    status: ['Open to Work', 'TypeScript', 'UTF-8'],
  },
  stats: STATS,
  story: {
    eyebrow: 'My Story',
    title: 'How I Got Here',
    paragraphs: [
      'I started my career in accounting, then spent years in pharmaceutical sales, meeting clients every day and working to targets. Along the way I kept noticing how much good software shaped the work.',
      'In 2023 I made the switch. I taught myself JavaScript, React and Vue, joined Miracle Yard as an intern, and within a year was rebuilding a live restaurant platform in Vue 3 on my own. At Galli Maps I built the public website and the admin dashboard behind it.',
      'Today I work mainly in Next.js and TypeScript, building company websites, landing pages and CMS dashboards. My business background helps me ask the right questions before I write code.',
    ],
  },
  strengths: {
    eyebrow: 'What I Bring',
    title: 'Why Teams Hire Me',
    text: 'Each point is backed by real work on this site.',
    items: [
      { icon: 'code', title: 'Production Next.js & TypeScript', text: 'I build and ship client websites and landing pages at Plex Bit, from design to production.' },
      { icon: 'dashboard', title: 'Dashboards End to End', text: 'I built the admin dashboards for Paradise Hills Resort, the new Plex Bit website and Galli Maps.' },
      { icon: 'migrate', title: 'Learns Fast, Owns the Work', text: "Within my first year as a developer, I took over a live product's move from Vue 2 to Vue 3 and rebuilt most of it on my own." },
      { icon: 'business', title: 'Business and Client Sense', text: 'Eight years in finance and sales taught me to understand requirements, talk to clients and hit deadlines.' },
    ],
  },
  experience: { eyebrow: 'Experience', title: "Where I've Worked", jobs: EXPERIENCE, currentLabel: 'Current Role' },
  beforeCode: {
    eyebrow: 'Before Code',
    title: 'Eight Years on the Business Side',
    text: 'Accounting taught me accuracy and deadlines. Sales taught me to listen to what people actually need. Both show up in how I build interfaces.',
    ledgerTitle: 'Balance Carried Forward',
    columns: ['Period', 'Role', 'What I carried into dev work'],
    rows: [
      { period: '2022', role: 'Territory Executive', company: 'Shree Om Brothers (Pfizer India)', carried: 'Clear communication with clients' },
      { period: '2017–22', role: 'Medical Sales Officer', company: 'Omnica Laboratories', carried: 'Understanding what users actually need' },
      { period: '2014–17', role: 'Account Officer', company: 'Max International', carried: 'Accuracy, records and deadlines' },
    ],
    totalLabel: 'Total',
    total: '8 yrs business + 1.8+ yrs frontend',
  },
  skills: {
    eyebrow: 'Loadout',
    title: 'What I Work With',
    text: 'Highlighted tools are what I use every day. Vue and Nuxt are from earlier roles.',
    earlier: 'Earlier',
    groups: [
      { title: 'Languages', items: [{ name: 'TypeScript', main: true }, { name: 'JavaScript', main: true }, { name: 'HTML' }, { name: 'CSS' }] },
      { title: 'Frameworks', items: [{ name: 'Next.js', main: true }, { name: 'React', main: true }, { name: 'Vue 3', earlier: true }, { name: 'Nuxt 3', earlier: true }] },
      { title: 'Styling & Motion', items: [{ name: 'Tailwind CSS', main: true }, { name: 'GSAP' }, { name: 'Responsive design' }, { name: 'Figma' }] },
      { title: 'Data & Tools', items: [{ name: 'REST APIs' }, { name: 'TanStack Query' }, { name: 'Node.js' }, { name: 'MongoDB' }, { name: 'Git & GitHub' }, { name: 'Vercel' }] },
    ],
  },
  education: {
    eyebrow: 'Education & Training',
    title: 'Business Degree, Self-Taught Code',
    groups: [
      { title: 'Education', rows: [
        { title: 'Master of Business Studies (MBS)', place: 'Shankar Dev Campus', year: '2019' },
        { title: 'Bachelor of Business Studies (BBS)', place: 'Public Youth Campus', year: '2011' },
        { title: 'CA Foundation', place: 'ICAN', year: '2009' },
      ] },
      { title: 'Training', rows: [
        { title: 'UI/UX Design crash course', place: 'Deerwalk Training Center', year: 'Course' },
        { title: 'JavaScript and React', place: 'freeCodeCamp', year: 'Self-study' },
        { title: 'Vue.js', place: 'The Net Ninja', year: 'Self-study' },
      ] },
    ],
  },
}

// The contact block at the end of every page (id "contact", the target of every "Hire Me").
export const CONTACT = {
  id: 'contact',
  eyebrow: 'Contact',
  title: "Hiring a Frontend Developer? Let's Talk.",
  text: "Send me a short note about the role and I'll get back to you. My résumé is one click away.",
  primary: 'Email Me',
  primaryLink: LINKS.hireEmail,
  secondary: 'Download Résumé',
  resumeLink: LINKS.resume,
  resumeFile: 'Nirmal-Maharjan-Resume.pdf',
  email: 'nirmalmhjr@gmail.com',
  copy: 'Copy',
  copied: 'Copied',
  rows: [
    { label: 'GitHub', value: '@nirmalmhjr', link: LINKS.github },
    { label: 'LinkedIn', value: 'in/nirmal-maharjan', link: LINKS.linkedin },
    { label: 'Looking for', value: 'Full-time frontend roles, remote or in Kathmandu' },
  ],
  emailLabel: 'Email',
  timeLabel: 'Local time',
  timeZone: 'Asia/Kathmandu',
  timeZoneLabel: 'Kathmandu (UTC+5:45)',
}

export const FOOTER = {
  logoLabel: 'Grand Theft Developer',
  tagline: 'Frontend developer in Kathmandu, Nepal. Building websites, landing pages and CMS dashboards with Next.js and TypeScript.',
  pill: { title: 'Build Your Own', text: "Want a portfolio like this? Here's how it was built, step by step.", link: LINKS.buildYourOwn },
  socials: [
    { label: 'GitHub', link: LINKS.github },
    { label: 'LinkedIn', link: LINKS.linkedin },
    { label: 'Email', link: LINKS.email },
  ],
  links: [
    { label: 'Projects', link: LINKS.projects },
    { label: 'About', link: LINKS.about },
    { label: 'Blog', link: LINKS.blog },
    { label: 'Résumé', link: LINKS.resume },
  ],
  badge: { title: 'Rated D for Developer', text: 'Clean Code, Mild Refactoring, Frequent Coffee.', link: LINKS.about },
  copyright: '© 2026 Grand Theft Developer.',
  disclaimer: DISCLAIMER,
}
