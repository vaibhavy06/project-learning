// Dhruvi Mittal — content for the cinematic white/red experience.
// Keep claims limited to verified portfolio, resume, and public GitHub information.

export const profile = {
  brand: 'DM',
  first: 'DHRUVI',
  full: 'Dhruvi Mittal',
  topLabel: 'DHRUVI MITTAL®',
  subLabel: 'FULL-STACK · AI · PRODUCTS',
  role: 'Full-Stack Developer | AI Engineer | Co-Founder',
  status: 'BCA @ VIPS · SHUDVETA · DELHI',
  tagline:
    'Building software that solves real problems — across web, mobile, healthcare, insurance and AI-powered products.',
  education: {
    degree: 'Bachelor of Computer Applications',
    institution: 'Vivekananda Institute of Professional Studies, Delhi',
    year: '2024 — Present',
  },
  github: 'https://github.com/dhruvi2006',
  linkedin: 'https://www.linkedin.com/in/dhruvimit06',
  instagram: 'https://instagram.com/dhruvi_mit',
  email: 'dhruvimittal0608@gmail.com',
  location: 'Delhi, India',
  resume: '/Dhruvi%20mittal.pdf',
}

export const navItems = [
  { id: 'hero', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'research', label: 'AI' },
  { id: 'work', label: 'WORK' },
  { id: 'journey', label: 'EXPERIENCE' },
  { id: 'skills', label: 'TOOLKIT' },
  { id: 'contact', label: 'CONTACT' },
]

export const about = {
  label: '01 / BEHIND THE CODE',
  heading: ['MORE THAN', 'JUST CODE.', 'BUILDING', 'WHAT MATTERS.'],
  manifesto:
    "I'm Dhruvi — a BCA student at VIPS Delhi and Co-Founder of Shudveta IT Solutions, building production-ready web, mobile and AI-powered products across healthcare, insurance, automation and commerce.",
  body: [
    'My work sits at the intersection of engineering and product thinking: understanding the real problem, designing the experience, then shipping software that is reliable, useful and considered.',
    'I work across frontend, backend, mobile and AI integrations — from client platforms at Lubeck to products like IPD Now, MiAssured, Zynced and FSK Foil.',
  ],
  highlights: [
    { label: 'Co-Founder', value: 'Shudveta IT Solutions' },
    { label: 'Education', value: 'BCA — VIPS Delhi' },
    { label: 'Focus', value: 'Web · Mobile · AI' },
  ],
  stats: [
    { value: 9, decimals: 0, prefix: '', suffix: '', label: 'Selected Projects' },
    { value: 4, decimals: 0, prefix: '', suffix: '', label: 'Verified Roles' },
    { value: 2025, decimals: 0, prefix: '', suffix: '', label: 'Building Since' },
  ],
}

export const research = {
  label: '02 / AI & PRODUCT',
  heading: ['BEYOND', 'THE OBVIOUS.', 'BUILT TO MATTER.'],
  affiliation: 'DHRUVI MITTAL',
  domain: 'AI ENGINEER · FULL-STACK DEVELOPER',
  description:
    'Exploring how AI can make software more useful — from document understanding and healthcare workflows to automation and product experiences that reduce friction.',
  distinction:
    'Hands-on work across LLM integrations, healthcare platforms, insurance insights and client systems shipped through Shudveta IT Solutions.',
  interests: [
    'AI Engineering',
    'LLM Integrations',
    'Healthcare Technology',
    'Insurance Systems',
    'Automation',
    'Full-Stack Products',
    'Mobile Apps',
    'Cloud & DevOps',
  ],
}

export type ProjectVisual = 'image'

export type Project = {
  no: string
  tier: 'FEATURED WORK' | 'CLIENT SYSTEMS' | 'PRODUCTS'
  name: string
  repoName?: string
  kind: string
  desc: string
  longDescription: string
  role?: string
  tech: string[]
  features: string[]
  image: string
  github?: string
  live?: string
  liveLabel?: string
  visual: ProjectVisual
}

export const projects: Project[] = [
  {
    no: '01',
    tier: 'FEATURED WORK',
    name: 'IPD Now',
    kind: 'AI & HEALTHCARE / MOBILE',
    desc: 'AI-first health management platform with secure records, care workflows and Dr. Healio assistance.',
    longDescription:
      'Developed and scaled IPD Now, an AI-first health management platform focused on centralized digital healthcare and intelligent patient care, including secure health record management, AI-powered assistance through Dr. Healio and streamlined healthcare workflows.',
    tech: ['Next.js', 'React', 'TypeScript', 'AI', 'Healthcare'],
    features: ['Secure health records', 'AI-assisted care workflows', 'Patient management'],
    image: '/images/ipdnow.webp',
    live: 'https://shudveta.in/projects',
    liveLabel: 'View on Shudveta',
    visual: 'image',
  },
  {
    no: '02',
    tier: 'FEATURED WORK',
    name: 'Zynced AI',
    kind: 'AI & AUTOMATION',
    desc: 'Collaborative AI workspace where specialized agents reason together for deeper, more thoughtful responses.',
    longDescription:
      'An AI workspace where multiple specialized agents collaborate to deliver more accurate responses, enhancing quality through collaborative reasoning, deeper analysis and reduced hallucinations.',
    tech: ['LLMs', 'AI Agents', 'Voice Interface', 'Automation'],
    features: ['Multi-agent reasoning', 'Voice interface', 'Deeper analysis workflows'],
    image: '/images/zynced.webp',
    visual: 'image',
  },
  {
    no: '03',
    tier: 'FEATURED WORK',
    name: 'FSK Foil Products',
    kind: 'WEB & E-COMMERCE',
    desc: 'Product showcase website presenting Foil-Scrim-Kraft insulation materials and industrial applications.',
    longDescription:
      'Designed and developed a product showcase website for FSK Foil Products to present insulation materials and educate users about their industrial applications.',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    features: ['Product showcase', 'Industrial applications content', 'Responsive marketing site'],
    image: '/images/fskfoil.webp',
    live: 'https://fskfoil.com/',
    visual: 'image',
  },
  {
    no: '04',
    tier: 'FEATURED WORK',
    name: 'MiAssured',
    kind: 'AI & HEALTHCARE',
    desc: 'AI-powered insurance insights platform that turns policy documents into visual dashboards and chat-ready understanding.',
    longDescription:
      'An AI-powered insurance insights platform that analyzes insurance documents and transforms complex policy information into interactive visual dashboards, charts and simplified insights, with chat access to insurance data.',
    tech: ['React', 'Vite', 'Firebase', 'Gemini', 'Data Visualization'],
    features: ['Document analysis', 'Visual dashboards', 'Chat-ready insurance insights'],
    image: '/images/miassured.webp',
    live: 'https://miassuredalpha.vercel.app/',
    visual: 'image',
  },
  {
    no: '05',
    tier: 'PRODUCTS',
    name: 'Ridezo',
    kind: 'WEB & E-COMMERCE',
    desc: 'WhatsApp-based transportation booking landing page for quick ride bookings.',
    longDescription:
      'Developed a WhatsApp-based transportation booking landing page for Ridezo, enabling users to quickly book rides through a simple conversational flow.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    features: ['WhatsApp booking flow', 'Responsive landing page', 'Conversational UX'],
    image: '/images/ridezo.webp',
    github: 'https://github.com/dhruvi2006/ridezo',
    visual: 'image',
  },
  {
    no: '06',
    tier: 'PRODUCTS',
    name: 'Forkup',
    kind: 'WEB & E-COMMERCE',
    desc: 'Modern restaurant website showcasing the menu and enabling seamless online ordering.',
    longDescription:
      'Developed a modern restaurant website for Forkup, showcasing the menu and enabling seamless online ordering while aligning with the brand\'s premium identity.',
    tech: ['Next.js', 'React', 'Tailwind CSS'],
    features: ['Menu showcase', 'Online ordering', 'Premium brand experience'],
    image: '/images/forkup.webp',
    live: 'https://forkups.vercel.app/',
    visual: 'image',
  },
  {
    no: '07',
    tier: 'CLIENT SYSTEMS',
    name: 'Lubeck Elevators Ecosystem',
    kind: 'WEB & OPERATIONS',
    desc: 'Digital ecosystem including the website, internal team management system and client app for service operations.',
    longDescription:
      'Built the Lubeck Elevators digital ecosystem, including the company website, internal team management system and client app for complaint handling, technician assignment and service workflow management.',
    tech: ['Next.js', 'React', 'TypeScript'],
    features: ['Company website', 'Team management system', 'Client service workflows'],
    image: '/images/lubeckelevators.webp',
    live: 'https://lubeckelevators.com/',
    visual: 'image',
  },
  {
    no: '08',
    tier: 'CLIENT SYSTEMS',
    name: 'Lubeck Exports Commerce',
    kind: 'WEB & E-COMMERCE',
    desc: 'E-commerce platform with API-integrated product and order management, data parsing and admin operations.',
    longDescription:
      'Developed and deployed an e-commerce platform for Lubeck Exports with API-integrated product and order management, data parsing, order placement workflows and a custom admin panel for streamlined business operations and inventory management.',
    tech: ['E-commerce', 'API Integration', 'Admin Dashboard', 'Inventory'],
    features: ['Product & order management', 'API integrations', 'Admin operations panel'],
    image: '/images/lubeckexports.webp',
    live: 'https://lubeckexports.com/',
    visual: 'image',
  },
  {
    no: '09',
    tier: 'CLIENT SYSTEMS',
    name: 'Smart Ethnics',
    kind: 'WEB & E-COMMERCE',
    desc: 'Full-featured e-commerce platform with a secure online store and admin dashboard for products, orders and payments.',
    longDescription:
      'Developed and deployed a full-featured e-commerce platform for Smart Ethnics via Shudveta IT Solutions, featuring a secure online store and comprehensive admin dashboard for product, order, inventory and payment management.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    features: ['Secure online store', 'Admin dashboard', 'Order & inventory management'],
    image: '/images/smartethnics.webp',
    visual: 'image',
  },
]

export const featuredExperience = {
  badge: 'SHUDVETA',
  organization: 'Shudveta IT Solutions',
  position: 'Co-Founder',
  category: 'AI · FULL-STACK · PRODUCTS',
  description:
    'Co-founded Shudveta IT Solutions, building software products and shaping technical strategy across web, mobile and AI solutions for clients and ventures.',
}

export const journey = [
  {
    tag: '2026',
    title: 'Software Developer Intern',
    org: 'iTuple Technologies · Jan — May 2026',
    text: 'Contributed to software development, full-stack projects, API integrations and internal tooling with the engineering team.',
  },
  {
    tag: '2025',
    title: 'Software Developer',
    org: 'Lubeck Elevators · Jun — Jul 2025',
    text: 'Worked on web applications, admin dashboards, client portals and digital systems for elevator services.',
  },
  {
    tag: '2025',
    title: 'Web Developer',
    org: 'Lubeck Exports · Jul — Aug 2025',
    text: 'Developed e-commerce functionality, inventory management and digital platforms for export operations.',
  },
  {
    tag: '2024',
    title: 'BCA Begins',
    org: 'Vivekananda Institute of Professional Studies, Delhi',
    text: 'Started Bachelor of Computer Applications — focusing on programming fundamentals, CS foundations and building practical software.',
  },
]

export const orbitSkills = [
  'React',
  'Next.js',
  'TypeScript',
  'Tailwind CSS',
  'FastAPI',
  'Firebase',
  'Supabase',
  'MongoDB',
  'React Native',
  'Expo',
  'OpenAI',
  'Gemini',
  'Hugging Face',
  'REST APIs',
  'Docker',
  'GitHub Actions',
]

export const skillGroups = [
  { k: 'FRONTEND', v: 'React · Next.js · TypeScript · Tailwind CSS · HTML/CSS' },
  { k: 'BACKEND', v: 'FastAPI · Node.js · REST APIs · Firebase · Supabase' },
  { k: 'MOBILE', v: 'React Native · Expo' },
  { k: 'AI & AUTOMATION', v: 'OpenAI · Gemini · Hugging Face · LLM integrations' },
  { k: 'DATABASES', v: 'MongoDB · Supabase · Firebase' },
  { k: 'CLOUD & DEVOPS', v: 'Docker · GitHub Actions · Cloud platforms' },
]

export const philosophy = {
  quote: 'Good software should feel effortless and meaningful.',
  body: 'I like understanding the real problem before writing the solution — whether it is a client platform, a healthcare workflow or an AI product that needs to be trusted.',
}
