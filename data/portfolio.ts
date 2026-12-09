export const profile = {
  name: "Dhruvi Mittal",
  firstName: "Dhruvi",
  monogram: "DM",
  role: "Full-Stack Developer & AI Engineer",
  eyebrow: "A little bit of code, a lot of creativity",
  headline: "Hello, I'm Dhruvi.",
  statement: "Building software that solves real problems.",
  bio: "I turn ambitious ideas into thoughtful digital experiences, intelligent products and software that makes a difference.",
  location: "Delhi, India",
  email: "dhruvimittal0608@gmail.com",
  availability: "Open to internships, roles, freelance projects and collaborations",
  portrait: "/images/portrait.webp",
  resume: "/Dhruvi%20mittal.pdf",
}

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dhruvimit06", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/dhruvi2006", icon: "github" },
  { label: "Instagram", href: "https://instagram.com/dhruvi_mit", icon: "instagram" },
  { label: "X", href: "https://x.com/dhruvi_mit", icon: "x" },
] as const

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const

export const about = {
  label: "01 / About",
  title: "More than just code.",
  paragraphs: [
    "I'm Dhruvi — a BCA student at Vivekananda Institute of Professional Studies, Delhi, and Co-Founder of Shudveta IT Solutions. I build production-ready web, mobile and AI-powered products across healthcare, insurance, automation and business operations.",
    "My work sits at the intersection of engineering and product thinking: understanding the real problem, designing the experience, then shipping software that is reliable, useful and considered.",
  ],
  facts: [
    { label: "Currently", value: "BCA, VIPS Delhi" },
    { label: "Building", value: "Shudveta IT Solutions" },
    { label: "Focus", value: "Web · Mobile · AI" },
    { label: "Based in", value: "Delhi, India" },
  ],
  traits: [
    "Building things that solve real problems",
    "Exploring new technologies",
    "Turning ideas into products",
    "Creative problem-solving",
    "Learning and experimenting",
    "Designing meaningful digital experiences",
  ],
}

export const experience = [
  {
    company: "Shudveta IT Solutions",
    role: "Co-Founder",
    period: "2025 — Present",
    year: "2025",
    link: "https://shudveta.in",
    description: "Building software products, shaping technical strategy and working across web, mobile and AI solutions for clients and ventures.",
    tags: ["Product", "Web", "Mobile", "AI"],
  },
  {
    company: "iTuple Technologies",
    role: "Software Developer Intern",
    period: "Jan 2026 — May 2026",
    year: "2026",
    link: "https://www.ituple.com/",
    description: "Contributed to software development, full-stack projects, API integrations and internal tooling with the engineering team.",
    tags: ["Full-stack", "APIs", "Tooling"],
  },
  {
    company: "Lubeck Elevators",
    role: "Software Developer",
    period: "Jun 2025 — Jul 2025",
    year: "2025",
    link: "https://lubeckelevators.com/",
    description: "Worked on web applications, admin dashboards, client portals and digital systems for elevator services.",
    tags: ["Web apps", "Dashboards", "Portals"],
  },
  {
    company: "Lubeck Exports",
    role: "Web Developer",
    period: "Jul 2025 — Aug 2025",
    year: "2025",
    link: "https://lubeckexports.com/",
    description: "Developed e-commerce functionality, inventory management and digital platforms for export operations.",
    tags: ["E-commerce", "Inventory", "Web"],
  },
] as const

export type Project = {
  id: string
  index: string
  title: string
  category: string
  categories: string[]
  description: string
  longDescription: string
  technologies: string[]
  image: string
  live?: string
  liveLabel?: string
  github?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: "ipd-now",
    index: "01",
    title: "IPD Now",
    category: "AI & Healthcare",
    categories: ["AI & Healthcare", "Mobile Apps"],
    description: "AI-first health management platform with secure records, care workflows and Dr. Healio assistance.",
    longDescription: "Developed and scaled IPD Now, an AI-first health management platform focused on centralized digital healthcare and intelligent patient care, including secure health record management, AI-powered assistance through Dr. Healio and streamlined healthcare workflows.",
    technologies: ["Next.js", "React", "TypeScript", "AI", "Healthcare"],
    image: "/images/ipdnow.webp",
    live: "https://shudveta.in/projects",
    liveLabel: "View on Shudveta",
    featured: true,
  },
  {
    id: "zynced-ai",
    index: "02",
    title: "Zynced AI",
    category: "AI & Automation",
    categories: ["AI & Automation", "AI & Healthcare"],
    description: "Collaborative AI workspace where specialized agents reason together for deeper, more thoughtful responses.",
    longDescription: "An AI workspace where multiple specialized agents collaborate to deliver more accurate responses, enhancing quality through collaborative reasoning, deeper analysis and reduced hallucinations.",
    technologies: ["LLMs", "AI Agents", "Voice Interface", "Automation"],
    image: "/images/zynced.webp",
    featured: true,
  },
  {
    id: "fsk-foil",
    index: "03",
    title: "FSK Foil Products",
    category: "Web & E-Commerce",
    categories: ["Web & E-Commerce"],
    description: "Product showcase website presenting Foil-Scrim-Kraft insulation materials and industrial applications.",
    longDescription: "Designed and developed a product showcase website for FSK Foil Products to present insulation materials and educate users about their industrial applications.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/fskfoil.webp",
    live: "https://fskfoil.com/",
  },
  {
    id: "miassured",
    index: "04",
    title: "MiAssured",
    category: "AI & Healthcare",
    categories: ["AI & Healthcare", "AI & Automation"],
    description: "AI-powered insurance insights platform that turns policy documents into visual dashboards and chat-ready understanding.",
    longDescription: "An AI-powered insurance insights platform that analyzes insurance documents and transforms complex policy information into interactive visual dashboards, charts and simplified insights, with chat access to insurance data.",
    technologies: ["React", "Vite", "Firebase", "Gemini", "Data Visualization"],
    image: "/images/miassured.webp",
    live: "https://miassuredalpha.vercel.app/",
  },
  {
    id: "ridezo",
    index: "05",
    title: "Ridezo",
    category: "Web & E-Commerce",
    categories: ["Web & E-Commerce"],
    description: "WhatsApp-based transportation booking landing page for quick ride bookings.",
    longDescription: "Developed a WhatsApp-based transportation booking landing page for Ridezo, enabling users to quickly book rides through a simple conversational flow.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/images/ridezo.webp",
    github: "https://github.com/dhruvi2006/ridezo",
  },
  {
    id: "forkup",
    index: "06",
    title: "Forkup",
    category: "Web & E-Commerce",
    categories: ["Web & E-Commerce"],
    description: "Modern restaurant website showcasing the menu and enabling seamless online ordering.",
    longDescription: "Developed a modern restaurant website for Forkup, showcasing the menu and enabling seamless online ordering while aligning with the brand's premium identity.",
    technologies: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/forkup.webp",
    live: "https://forkups.vercel.app/",
  },
  {
    id: "lubeck-elevators",
    index: "07",
    title: "Lubeck Elevators Ecosystem",
    category: "Web & E-Commerce",
    categories: ["Web & E-Commerce"],
    description: "Digital ecosystem including the website, internal team management system and client app for service operations.",
    longDescription: "Built the Lubeck Elevators digital ecosystem, including the company website, internal team management system and client app for complaint handling, technician assignment and service workflow management.",
    technologies: ["Next.js", "React", "TypeScript"],
    image: "/images/lubeckelevators.webp",
    live: "https://lubeckelevators.com/",
  },
  {
    id: "lubeck-exports",
    index: "08",
    title: "Lubeck Exports Commerce",
    category: "Web & E-Commerce",
    categories: ["Web & E-Commerce"],
    description: "E-commerce platform with API-integrated product and order management, data parsing and admin operations.",
    longDescription: "Developed and deployed an e-commerce platform for Lubeck Exports with API-integrated product and order management, data parsing, order placement workflows and a custom admin panel for streamlined business operations and inventory management.",
    technologies: ["E-commerce", "API Integration", "Admin Dashboard", "Inventory"],
    image: "/images/lubeckexports.webp",
  },
  {
    id: "smart-ethnics",
    index: "09",
    title: "Smart Ethnics",
    category: "Web & E-Commerce",
    categories: ["Web & E-Commerce"],
    description: "Full-featured e-commerce platform with a secure online store and admin dashboard for products, orders and payments.",
    longDescription: "Developed and deployed a full-featured e-commerce platform for Smart Ethnics via Shudveta IT Solutions, featuring a secure online store and comprehensive admin dashboard for product, order, inventory and payment management.",
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/images/smartethnics.webp",
  },
]

export const skills = [
  { title: "Frontend", icon: "layout", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", icon: "server", items: ["FastAPI", "Firebase", "Supabase", "MongoDB", "REST APIs"] },
  { title: "Mobile Development", icon: "smartphone", items: ["React Native", "Expo"] },
  { title: "AI & Automation", icon: "sparkles", items: ["OpenAI", "Gemini", "Hugging Face", "LLM integrations"] },
  { title: "DevOps & Cloud", icon: "cloud", items: ["Docker", "GitHub Actions", "Cloud Platforms"] },
] as const

export const milestones = [
  { year: "2024", title: "BCA begins", text: "Started Bachelor of Computer Applications at Vivekananda Institute of Professional Studies, Delhi." },
  { year: "2025", title: "Shudveta founded", text: "Co-founded Shudveta IT Solutions and began shipping client products across web, mobile and AI." },
  { year: "2025", title: "Client systems shipped", text: "Built digital ecosystems for Lubeck Elevators and Lubeck Exports." },
  { year: "2026", title: "iTuple internship", text: "Joined iTuple Technologies as Software Developer Intern, contributing to full-stack projects and internal tooling." },
] as const

export const filters = ["All Projects", "AI & Healthcare", "Web & E-Commerce", "Mobile Apps", "AI & Automation"] as const
