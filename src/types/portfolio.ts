// ============================================================================
// Core portfolio data types — every section renders from these shapes.
// Nothing in components/ should hardcode content; it all flows from
// src/config/portfolio.config.ts (which conforms to PortfolioConfig below).
// ============================================================================

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "twitter"
  | "instagram"
  | "youtube"
  | "dribbble"
  | "medium"
  | "dev"
  | "website"
  | "email";

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  label: string;
}

export interface PersonalInfo {
  name: string;
  initials: string;
  roles: string[]; // rotates in the hero typing animation
  tagline: string; // one-line hook under the name
  bio: string; // short intro paragraph (hero)
  longBio: string[]; // paragraphs for the About section
  location: string;
  email: string;
  phone?: string;
  avatarUrl: string;
  resumeUrl: string;
  availability: {
    isAvailable: boolean;
    label: string; // e.g. "Open to new projects"
  };
  social: SocialLink[];
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string; // "+", "%", etc.
}

export interface FunFact {
  id: string;
  emoji: string;
  text: string;
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  description: string;
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Cloud"
  | "Mobile"
  | "AI"
  | "DevOps"
  | "Tools";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: number; // 0-100
  icon?: string; // icon key resolved via icon-map
  yearsOfExperience?: number;
}

export type ServiceIcon =
  | "frontend"
  | "backend"
  | "fullstack"
  | "ai"
  | "uiux"
  | "api"
  | "performance";

export interface Service {
  id: string;
  icon: ServiceIcon;
  title: string;
  description: string;
  technologies: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  companyUrl?: string;
  position: string;
  location: string;
  startDate: string; // "2023-01"
  endDate: string | "present";
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  logoUrl?: string;
}

export type ProjectCategory =
  | "React"
  | "Next.js"
  | "AI"
  | "Mobile"
  | "Backend"
  | "Full Stack";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string; // for the card
  description: string[]; // paragraphs for modal / case study
  coverImage: string;
  gallery?: string[];
  videoUrl?: string;
  technologies: string[];
  categories: ProjectCategory[];
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  role?: string;
  duration?: string;
  challenge?: string;
  solution?: string;
  results?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  rating: number; // 1-5
  quote: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  logoUrl: string;
  date: string;
  credentialUrl?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
  readingTime: string;
  tags: string[];
}

export interface ThemeConfig {
  defaultMode: "dark" | "light" | "system";
  primaryColor: string; // HSL triplet e.g. "217 91% 60%"
  accentColor: string;
  radius: string; // e.g. "0.75rem"
  fontDisplay: string;
  fontBody: string;
  fontMono: string;
}

export interface SiteMeta {
  title: string;
  description: string;
  url: string;
  ogImage: string;
  keywords: string[];
  locale: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface PortfolioConfig {
  meta: SiteMeta;
  personal: PersonalInfo;
  nav: NavLink[];
  stats: Stat[];
  funFacts: FunFact[];
  timeline: TimelineEntry[];
  services: Service[];
  skills: Skill[];
  experience: ExperienceEntry[];
  projects: Project[];
  testimonials: Testimonial[];
  certifications: Certification[];
  blogPosts: BlogPost[];
  theme: ThemeConfig;
}
