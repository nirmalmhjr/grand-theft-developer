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
