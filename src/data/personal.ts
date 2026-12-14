import type {
  PersonalInfo,
  NavLink,
  Stat,
  FunFact,
  TimelineEntry,
  SiteMeta,
} from "@/types/portfolio";

export const meta: SiteMeta = {
  title: "Arjun Vale — Full Stack & AI Engineer",
  description:
    "Arjun Vale builds fast, accessible web products and ships AI features that actually hold up in production. Full stack engineer specializing in React, Next.js, and applied AI.",
  url: "https://arjunvale.dev",
  ogImage: "/og-image.png",
  keywords: [
    "Arjun Vale",
    "Full Stack Developer",
    "AI Engineer",
    "React Developer",
    "Next.js Developer",
    "Software Engineer Portfolio",
  ],
  locale: "en_US",
};

export const personal: PersonalInfo = {
  name: "Arjun Vale",
  initials: "AV",
  roles: [
    "Full Stack Engineer",
    "AI Integration Specialist",
    "Product-Minded Developer",
    "React & Next.js Expert",
  ],
  tagline: "I build the parts of the internet that need to actually work.",
  bio: "Full stack engineer with 6+ years turning ambitious product ideas into fast, reliable software — from pixel-level interfaces to the AI systems running underneath them.",
  longBio: [
    "I started out fixing WordPress themes for local businesses and got hooked on the moment a layout finally snapped into place. Fifteen years and a few thousand pull requests later, that feeling hasn't gone away — it's just moved further up the stack.",
    "These days I split my time between building interfaces people enjoy using and the backend systems, pipelines, and AI features that make those interfaces feel smart. I care less about which framework is trending and more about whether the thing ships, holds up under real traffic, and is pleasant for the next engineer to touch.",
    "Outside of client work, I maintain a couple of open-source libraries, write about the practical side of shipping AI features, and I'm slowly making my way through every mechanical keyboard switch ever manufactured.",
  ],
  location: "Karachi, Pakistan (Remote-first)",
  email: "hello@arjunvale.dev",
  phone: "+92 300 1234567",
  avatarUrl: "/images/avatar.svg",
  resumeUrl: "/resume/arjun-vale-resume.pdf",
  availability: {
    isAvailable: true,
    label: "Open to new projects",
  },
  social: [
    { platform: "github", url: "https://github.com/arjunvale", label: "GitHub" },
    { platform: "linkedin", url: "https://linkedin.com/in/arjunvale", label: "LinkedIn" },
    { platform: "twitter", url: "https://twitter.com/arjunvale", label: "Twitter / X" },
    { platform: "dev", url: "https://dev.to/arjunvale", label: "DEV Community" },
    { platform: "email", url: "mailto:hello@arjunvale.dev", label: "Email" },
  ],
};

export const nav: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const stats: Stat[] = [
  { id: "experience", label: "Years Experience", value: 6, suffix: "+" },
  { id: "projects", label: "Projects Shipped", value: 74, suffix: "+" },
  { id: "clients", label: "Happy Clients", value: 38, suffix: "+" },
  { id: "technologies", label: "Technologies Used", value: 42, suffix: "+" },
];

export const funFacts: FunFact[] = [
  { id: "keyboards", emoji: "⌨️", text: "Owns 11 mechanical keyboards. Actively regrets none." },
  { id: "coffee", emoji: "☕", text: "Ships better code after the second flat white." },
  { id: "oss", emoji: "🌱", text: "Maintains two open-source libraries with 4k+ combined stars." },
  { id: "night-owl", emoji: "🦉", text: "Does his best debugging between 11pm and 1am." },
];

export const timeline: TimelineEntry[] = [
  { id: "t1", year: "2019", title: "Wrote my first production PR", description: "Joined a seed-stage startup as an intern and shipped a real feature in week two." },
  { id: "t2", year: "2020", title: "Went full stack", description: "Moved from frontend-only work into Node.js services, databases, and infra." },
  { id: "t3", year: "2022", title: "Led my first engineering team", description: "Took on technical leadership for a 6-person team building a fintech platform." },
  { id: "t4", year: "2023", title: "Started freelancing full-time", description: "Left full-time employment to work directly with founders and product teams." },
  { id: "t5", year: "2024", title: "Shipped first production AI feature", description: "Built a retrieval-augmented support assistant handling 10k+ conversations a month." },
  { id: "t6", year: "2026", title: "Today", description: "Building full stack products and AI-powered features for teams who want both speed and quality." },
];
