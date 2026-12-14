import "server-only";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  socialLinks,
  navLinks,
  stats,
  funFacts,
  timelineEntries,
  skills,
  services,
  experience,
  projects,
  testimonials,
  certifications,
  blogPosts,
} from "@/db/schema";
import type {
  PortfolioConfig,
  PersonalInfo,
  SiteMeta,
  ThemeConfig,
  SocialPlatform,
  SkillCategory,
  ServiceIcon,
  ProjectCategory,
} from "@/types/portfolio";

/**
 * Fetches every content table and shapes it into the same PortfolioConfig
 * contract the (now-removed) static config used to export. This keeps every
 * section component's prop shape identical to before — only the source of
 * the data changed, from a static import to a live DB query.
 *
 * Called once, server-side, at the top of app/page.tsx (and wherever else
 * needs it), then passed down as props. Never call this from a "use client"
 * component — it touches the database directly.
 */
export async function getPortfolioData(): Promise<PortfolioConfig> {
  const [
    settingsRow,
    socialRows,
    navRows,
    statRows,
    funFactRows,
    timelineRows,
    skillRows,
    serviceRows,
    experienceRows,
    projectRows,
    testimonialRows,
    certificationRows,
    blogRows,
  ] = await Promise.all([
    db.query.siteSettings.findFirst({ where: (s, { eq }) => eq(s.id, "singleton") }),
    db.select().from(socialLinks).orderBy(asc(socialLinks.order)),
    db.select().from(navLinks).orderBy(asc(navLinks.order)),
    db.select().from(stats).orderBy(asc(stats.order)),
    db.select().from(funFacts).orderBy(asc(funFacts.order)),
    db.select().from(timelineEntries).orderBy(asc(timelineEntries.order)),
    db.select().from(skills).orderBy(asc(skills.order)),
    db.select().from(services).orderBy(asc(services.order)),
    db.select().from(experience).orderBy(asc(experience.order)),
    db.select().from(projects).orderBy(asc(projects.order)),
    db.select().from(testimonials).orderBy(asc(testimonials.order)),
    db.select().from(certifications).orderBy(asc(certifications.order)),
    db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(asc(blogPosts.order)),
  ]);

  const personal: PersonalInfo = {
    name: settingsRow?.name ?? "",
    initials: settingsRow?.initials ?? "",
    roles: settingsRow?.roles ?? [],
    tagline: settingsRow?.tagline ?? "",
    bio: settingsRow?.bio ?? "",
    longBio: settingsRow?.longBio ?? [],
    location: settingsRow?.location ?? "",
    email: settingsRow?.email ?? "",
    phone: settingsRow?.phone ?? undefined,
    avatarUrl: settingsRow?.avatarUrl ?? "",
    resumeUrl: settingsRow?.resumeUrl ?? "",
    availability: {
      isAvailable: settingsRow?.isAvailable ?? true,
      label: settingsRow?.availabilityLabel ?? "",
    },
    social: socialRows.map((s) => ({
      platform: s.platform as SocialPlatform,
      url: s.url,
      label: s.label,
    })),
  };

  const meta: SiteMeta = {
    title: settingsRow?.metaTitle ?? "",
    description: settingsRow?.metaDescription ?? "",
    url: settingsRow?.metaUrl ?? "https://example.com",
    ogImage: settingsRow?.metaOgImage ?? "/og-image.png",
    keywords: settingsRow?.metaKeywords ?? [],
    locale: settingsRow?.metaLocale ?? "en_US",
  };

  const theme: ThemeConfig = {
    defaultMode: (settingsRow?.themeDefaultMode ?? "dark") as ThemeConfig["defaultMode"],
    primaryColor: "0 0% 8%", // intentionally fixed — see globals.css comment
    accentColor: settingsRow?.themeAccentColor ?? "30 15% 35%",
    radius: settingsRow?.themeRadius ?? "0.25rem",
    fontDisplay: "var(--font-display)",
    fontBody: "var(--font-body)",
    fontMono: "var(--font-mono)",
  };

  return {
    meta,
    personal,
    theme,
    nav: navRows.map((n) => ({ label: n.label, href: n.href })),
    stats: statRows.map((s) => ({
      id: s.id,
      label: s.label,
      value: s.value,
      suffix: s.suffix ?? undefined,
    })),
    funFacts: funFactRows.map((f) => ({ id: f.id, emoji: f.emoji, text: f.text })),
    timeline: timelineRows.map((t) => ({
      id: t.id,
      year: t.year,
      title: t.title,
      description: t.description,
    })),
    skills: skillRows.map((s) => ({
      id: s.id,
      name: s.name,
      category: s.category as SkillCategory,
      level: s.level,
      icon: s.icon ?? undefined,
      yearsOfExperience: s.yearsOfExperience ?? undefined,
    })),
    services: serviceRows.map((s) => ({
      id: s.id,
      icon: s.icon as ServiceIcon,
      title: s.title,
      description: s.description,
      technologies: s.technologies,
      ctaLabel: s.ctaLabel,
      ctaHref: s.ctaHref,
    })),
    experience: experienceRows.map((e) => ({
      id: e.id,
      company: e.company,
      companyUrl: e.companyUrl ?? undefined,
      position: e.position,
      location: e.location,
      startDate: e.startDate,
      endDate: e.endDate as string | "present",
      responsibilities: e.responsibilities,
      achievements: e.achievements,
      technologies: e.technologies,
      logoUrl: e.logoUrl ?? undefined,
    })),
    projects: projectRows.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      description: p.description,
      coverImage: p.coverImage,
      gallery: p.gallery.length ? p.gallery : undefined,
      videoUrl: p.videoUrl ?? undefined,
      technologies: p.technologies,
      categories: p.categories as ProjectCategory[],
      featured: p.featured,
      liveUrl: p.liveUrl ?? undefined,
      githubUrl: p.githubUrl ?? undefined,
      role: p.role ?? undefined,
      duration: p.duration ?? undefined,
      challenge: p.challenge ?? undefined,
      solution: p.solution ?? undefined,
      results: p.results.length ? p.results : undefined,
    })),
    testimonials: testimonialRows.map((t) => ({
      id: t.id,
      name: t.name,
      role: t.role,
      company: t.company,
      avatarUrl: t.avatarUrl,
      rating: t.rating,
      quote: t.quote,
    })),
    certifications: certificationRows.map((c) => ({
      id: c.id,
      name: c.name,
      issuer: c.issuer,
      logoUrl: c.logoUrl,
      date: c.date,
      credentialUrl: c.credentialUrl ?? undefined,
    })),
    blogPosts: blogRows.map((b) => ({
      id: b.id,
      slug: b.slug,
      title: b.title,
      excerpt: b.excerpt,
      coverImage: b.coverImage,
      date: b.date,
      readingTime: b.readingTime,
      tags: b.tags,
    })),
  };
}

/** Lightweight settings-only fetch for things that need just meta/theme/name — layout.tsx, sitemap, robots, RSS — without paying for every other table. */
export async function getSiteSettings() {
  const row = await db.query.siteSettings.findFirst({
    where: (s, { eq }) => eq(s.id, "singleton"),
  });
  return {
    name: row?.name ?? "",
    initials: row?.initials ?? "",
    email: row?.email ?? "",
    metaTitle: row?.metaTitle ?? "",
    metaDescription: row?.metaDescription ?? "",
    metaUrl: row?.metaUrl ?? "https://example.com",
    metaOgImage: row?.metaOgImage ?? "/og-image.png",
    metaKeywords: row?.metaKeywords ?? [],
    metaLocale: row?.metaLocale ?? "en_US",
    themeDefaultMode: (row?.themeDefaultMode ?? "dark") as "dark" | "light" | "system",
    themeAccentColor: row?.themeAccentColor ?? "30 15% 35%",
    themeRadius: row?.themeRadius ?? "0.25rem",
  };
}

/** Nav links + personal info only — used by pages that render the Navbar/Footer but don't need every content table (project/blog detail pages). */
export async function getLayoutData() {
  const [settingsRow, socialRows, navRows] = await Promise.all([
    db.query.siteSettings.findFirst({ where: (s, { eq }) => eq(s.id, "singleton") }),
    db.select().from(socialLinks).orderBy(asc(socialLinks.order)),
    db.select().from(navLinks).orderBy(asc(navLinks.order)),
  ]);

  const personal: PersonalInfo = {
    name: settingsRow?.name ?? "",
    initials: settingsRow?.initials ?? "",
    roles: settingsRow?.roles ?? [],
    tagline: settingsRow?.tagline ?? "",
    bio: settingsRow?.bio ?? "",
    longBio: settingsRow?.longBio ?? [],
    location: settingsRow?.location ?? "",
    email: settingsRow?.email ?? "",
    phone: settingsRow?.phone ?? undefined,
    avatarUrl: settingsRow?.avatarUrl ?? "",
    resumeUrl: settingsRow?.resumeUrl ?? "",
    availability: {
      isAvailable: settingsRow?.isAvailable ?? true,
      label: settingsRow?.availabilityLabel ?? "",
    },
    social: socialRows.map((s) => ({
      platform: s.platform as SocialPlatform,
      url: s.url,
      label: s.label,
    })),
  };

  return {
    personal,
    nav: navRows.map((n) => ({ label: n.label, href: n.href })),
  };
}

/** Full row for a single blog post, including its Markdown/MDX body. */
export async function getBlogPostBySlug(slug: string) {
  return db.query.blogPosts.findFirst({
    where: (b, { eq, and }) => and(eq(b.slug, slug), eq(b.published, true)),
  });
}

export async function getAllPublishedBlogSlugs() {
  const rows = await db
    .select({ slug: blogPosts.slug })
    .from(blogPosts)
    .where(eq(blogPosts.published, true));
  return rows.map((r) => r.slug);
}

export async function getProjectBySlug(slug: string) {
  return db.query.projects.findFirst({ where: (p, { eq }) => eq(p.slug, slug) });
}

export async function getAllProjectSlugs() {
  const rows = await db.select({ slug: projects.slug }).from(projects);
  return rows.map((r) => r.slug);
}
