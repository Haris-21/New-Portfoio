/**
 * ============================================================================
 * portfolio.config.ts
 * ----------------------------------------------------------------------------
 * The SINGLE source of truth for every piece of content on this site.
 *
 * To re-skin this portfolio for someone else: edit the files inside
 * `src/data/*.ts` (or replace them entirely) — never edit the section
 * components in `src/components/sections`. Every component reads from the
 * `portfolioConfig` object exported here.
 * ============================================================================
 */

import type { PortfolioConfig } from "@/types/portfolio";
import { meta, personal, nav, stats, funFacts, timeline } from "@/data/personal";
import { skills } from "@/data/skills";
import { services } from "@/data/services";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { testimonials, certifications } from "@/data/testimonials";
import { blogPosts, themeConfig } from "@/data/blog";

export const portfolioConfig: PortfolioConfig = {
  meta,
  personal,
  nav,
  stats,
  funFacts,
  timeline,
  services,
  skills,
  experience,
  projects,
  testimonials,
  certifications,
  blogPosts,
  theme: themeConfig,
};

export default portfolioConfig;
