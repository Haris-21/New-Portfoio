import type { ComponentType } from "react";
import {
  Code2,
  Server,
  Layers,
  Sparkles,
  Palette,
  Plug,
  Gauge,
  Database,
  Wand2,
  Workflow,
  Activity,
  GitBranch,
  Link2,
  Globe,
  Mail,
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiVuedotjs,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiGraphql,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiPrisma,
  SiVercel,
  SiDocker,
  SiCloudflare,
  SiExpo,
  SiFigma,
  SiNotion,
} from "react-icons/si";
import {
  FaReact as FaReactNative,
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
  FaDribbble,
  FaAws,
} from "react-icons/fa6";
import type { ServiceIcon, SocialPlatform } from "@/types/portfolio";

/** Service card icons — key strings come straight from portfolio.config.ts */
export const serviceIconMap: Record<ServiceIcon, ComponentType<{ className?: string }>> = {
  frontend: Code2,
  backend: Server,
  fullstack: Layers,
  ai: Sparkles,
  uiux: Palette,
  api: Plug,
  performance: Gauge,
};

/** Social platform icons */
export const socialIconMap: Record<SocialPlatform, ComponentType<{ className?: string }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaXTwitter,
  instagram: FaInstagram,
  youtube: FaYoutube,
  dribbble: FaDribbble,
  medium: Globe,
  dev: Globe,
  website: Globe,
  email: Mail,
};

/** Skill / technology icons, keyed by the `icon` field in data/skills.ts */
export const skillIconMap: Record<string, ComponentType<{ className?: string }>> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  framer: SiFramer,
  vue: SiVuedotjs,
  nodejs: SiNodedotjs,
  express: SiExpress,
  nestjs: SiNestjs,
  graphql: SiGraphql,
  python: SiPython,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  prisma: SiPrisma,
  aws: FaAws,
  vercel: SiVercel,
  docker: SiDocker,
  cloudflare: SiCloudflare,
  reactNative: FaReactNative,
  expo: SiExpo,
  sparkles: Sparkles,
  link: Link2,
  database: Database,
  wand: Wand2,
  workflow: Workflow,
  github: FaGithub,
  activity: Activity,
  git: GitBranch,
  figma: SiFigma,
  notion: SiNotion,
};

export function getSkillIcon(key?: string) {
  if (!key) return Code2;
  return skillIconMap[key] ?? Code2;
}
