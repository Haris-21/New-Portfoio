/**
 * Seeds the database with starter content (the same sample persona used
 * throughout development) and creates the initial admin login.
 *
 * Run with: npm run db:seed
 *
 * Safe to re-run — it wipes and re-inserts content tables each time, but
 * leaves the admin_users table alone if an admin already exists (so you
 * don't get logged out / lose a changed password by reseeding content).
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import bcrypt from "bcryptjs";
import { db } from "../src/db";
import {
  siteSettings,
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
  adminUsers,
} from "../src/db/schema";
import { portfolioConfig } from "../src/config/portfolio.config";

async function readBlogContent(slug: string): Promise<string> {
  const filePath = path.join(process.cwd(), "content/blog", `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return "";
  const raw = fs.readFileSync(filePath, "utf-8");
  return matter(raw).content.trim();
}

async function main() {
  console.log("Seeding database…");
  const { personal, meta, theme, nav, stats: statsData, funFacts: funFactsData, timeline, skills: skillsData, services: servicesData, experience: experienceData, projects: projectsData, testimonials: testimonialsData, certifications: certificationsData, blogPosts: blogPostsData } = portfolioConfig;

  // --- Site settings (singleton) ---
  await db
    .insert(siteSettings)
    .values({
      id: "singleton",
      name: personal.name,
      initials: personal.initials,
      roles: personal.roles,
      tagline: personal.tagline,
      bio: personal.bio,
      longBio: personal.longBio,
      location: personal.location,
      email: personal.email,
      phone: personal.phone ?? null,
      avatarUrl: personal.avatarUrl,
      resumeUrl: personal.resumeUrl,
      isAvailable: personal.availability.isAvailable,
      availabilityLabel: personal.availability.label,
      metaTitle: meta.title,
      metaDescription: meta.description,
      metaUrl: meta.url,
      metaOgImage: meta.ogImage,
      metaKeywords: meta.keywords,
      metaLocale: meta.locale,
      themeDefaultMode: theme.defaultMode,
      themeAccentColor: theme.accentColor,
      themeRadius: theme.radius,
    })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: {
        name: personal.name,
        initials: personal.initials,
        roles: personal.roles,
        tagline: personal.tagline,
        bio: personal.bio,
        longBio: personal.longBio,
        location: personal.location,
        email: personal.email,
        phone: personal.phone ?? null,
        avatarUrl: personal.avatarUrl,
        resumeUrl: personal.resumeUrl,
        isAvailable: personal.availability.isAvailable,
        availabilityLabel: personal.availability.label,
        metaTitle: meta.title,
        metaDescription: meta.description,
        metaUrl: meta.url,
        metaOgImage: meta.ogImage,
        metaKeywords: meta.keywords,
        metaLocale: meta.locale,
        themeDefaultMode: theme.defaultMode,
        themeAccentColor: theme.accentColor,
        themeRadius: theme.radius,
        updatedAt: new Date(),
      },
    });
  console.log("  ✓ site_settings");

  // --- Ordered collections: wipe + reinsert, preserving array order via `order` ---
  await db.delete(socialLinks);
  await db.insert(socialLinks).values(
    personal.social.map((s, i) => ({ platform: s.platform, url: s.url, label: s.label, order: i }))
  );
  console.log("  ✓ social_links");

  await db.delete(navLinks);
  await db.insert(navLinks).values(nav.map((n, i) => ({ label: n.label, href: n.href, order: i })));
  console.log("  ✓ nav_links");

  await db.delete(stats);
  await db.insert(stats).values(
    statsData.map((s, i) => ({ label: s.label, value: s.value, suffix: s.suffix ?? null, order: i }))
  );
  console.log("  ✓ stats");

  await db.delete(funFacts);
  await db.insert(funFacts).values(
    funFactsData.map((f, i) => ({ emoji: f.emoji, text: f.text, order: i }))
  );
  console.log("  ✓ fun_facts");

  await db.delete(timelineEntries);
  await db.insert(timelineEntries).values(
    timeline.map((t, i) => ({ year: t.year, title: t.title, description: t.description, order: i }))
  );
  console.log("  ✓ timeline_entries");

  await db.delete(skills);
  await db.insert(skills).values(
    skillsData.map((s, i) => ({
      name: s.name,
      category: s.category,
      level: s.level,
      icon: s.icon ?? null,
      yearsOfExperience: s.yearsOfExperience ?? null,
      order: i,
    }))
  );
  console.log("  ✓ skills");

  await db.delete(services);
  await db.insert(services).values(
    servicesData.map((s, i) => ({
      icon: s.icon,
      title: s.title,
      description: s.description,
      technologies: s.technologies,
      ctaLabel: s.ctaLabel,
      ctaHref: s.ctaHref,
      order: i,
    }))
  );
  console.log("  ✓ services");

  await db.delete(experience);
  await db.insert(experience).values(
    experienceData.map((e, i) => ({
      company: e.company,
      companyUrl: e.companyUrl ?? null,
      position: e.position,
      location: e.location,
      startDate: e.startDate,
      endDate: e.endDate,
      responsibilities: e.responsibilities,
      achievements: e.achievements,
      technologies: e.technologies,
      logoUrl: e.logoUrl ?? null,
      order: i,
    }))
  );
  console.log("  ✓ experience");

  await db.delete(projects);
  await db.insert(projects).values(
    projectsData.map((p, i) => ({
      slug: p.slug,
      title: p.title,
      summary: p.summary,
      description: p.description,
      coverImage: p.coverImage,
      gallery: p.gallery ?? [],
      videoUrl: p.videoUrl ?? null,
      technologies: p.technologies,
      categories: p.categories,
      featured: p.featured,
      liveUrl: p.liveUrl ?? null,
      githubUrl: p.githubUrl ?? null,
      role: p.role ?? null,
      duration: p.duration ?? null,
      challenge: p.challenge ?? null,
      solution: p.solution ?? null,
      results: p.results ?? [],
      order: i,
    }))
  );
  console.log("  ✓ projects");

  await db.delete(testimonials);
  await db.insert(testimonials).values(
    testimonialsData.map((t, i) => ({
      name: t.name,
      role: t.role,
      company: t.company,
      avatarUrl: t.avatarUrl,
      rating: t.rating,
      quote: t.quote,
      order: i,
    }))
  );
  console.log("  ✓ testimonials");

  await db.delete(certifications);
  await db.insert(certifications).values(
    certificationsData.map((c, i) => ({
      name: c.name,
      issuer: c.issuer,
      logoUrl: c.logoUrl,
      date: c.date,
      credentialUrl: c.credentialUrl ?? null,
      order: i,
    }))
  );
  console.log("  ✓ certifications");

  await db.delete(blogPosts);
  const blogValues = await Promise.all(
    blogPostsData.map(async (b, i) => ({
      slug: b.slug,
      title: b.title,
      excerpt: b.excerpt,
      coverImage: b.coverImage,
      content: await readBlogContent(b.slug),
      date: b.date,
      readingTime: b.readingTime,
      tags: b.tags,
      published: true,
      order: i,
    }))
  );
  await db.insert(blogPosts).values(blogValues);
  console.log("  ✓ blog_posts");

  // --- Admin user (only created if none exists yet) ---
  const existingAdmin = await db.query.adminUsers.findFirst();
  if (!existingAdmin) {
    const email = process.env.ADMIN_EMAIL ?? "admin@example.com";
    const password = process.env.ADMIN_PASSWORD ?? "changeme123";
    const passwordHash = await bcrypt.hash(password, 12);
    await db.insert(adminUsers).values({ email, passwordHash, name: "Admin" });
    console.log(`  ✓ admin_users — created ${email}`);
    if (!process.env.ADMIN_PASSWORD) {
      console.log(
        `    ⚠ No ADMIN_PASSWORD set in .env — using default "changeme123". Change this immediately after first login.`
      );
    }
  } else {
    console.log("  · admin_users — admin already exists, leaving untouched");
  }

  console.log("Done.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
