import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  uuid,
  real,
} from "drizzle-orm/pg-core";

/**
 * ============================================================================
 * Database schema — the single source of truth for portfolio content now
 * lives here instead of src/config/portfolio.config.ts. Every table below
 * maps directly to a shape in src/types/portfolio.ts.
 *
 * Run `npm run db:push` after editing this file to sync the database.
 * ============================================================================
 */

// ---------------------------------------------------------------------------
// Auth — single admin user. No OAuth/session-adapter tables needed since
// NextAuth is configured with the Credentials provider + JWT session
// strategy (session lives in an encrypted cookie, not the database).
// ---------------------------------------------------------------------------
export const adminUsers = pgTable("admin_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull().default("Admin"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// ---------------------------------------------------------------------------
// Site settings — one singleton row holding personal info, SEO meta, and
// theme overrides. Enforced as a single row at the application layer (the
// admin UI always upserts id="singleton").
// ---------------------------------------------------------------------------
export const siteSettings = pgTable("site_settings", {
  id: text("id").primaryKey().default("singleton"),

  // Personal info
  name: text("name").notNull().default(""),
  initials: text("initials").notNull().default(""),
  roles: text("roles").array().notNull().default([]),
  tagline: text("tagline").notNull().default(""),
  bio: text("bio").notNull().default(""),
  longBio: text("long_bio").array().notNull().default([]),
  location: text("location").notNull().default(""),
  email: text("email").notNull().default(""),
  phone: text("phone"),
  avatarUrl: text("avatar_url").notNull().default(""),
  resumeUrl: text("resume_url").notNull().default(""),
  isAvailable: boolean("is_available").notNull().default(true),
  availabilityLabel: text("availability_label").notNull().default("Open to new projects"),

  // SEO meta
  metaTitle: text("meta_title").notNull().default(""),
  metaDescription: text("meta_description").notNull().default(""),
  metaUrl: text("meta_url").notNull().default("https://example.com"),
  metaOgImage: text("meta_og_image").notNull().default("/og-image.png"),
  metaKeywords: text("meta_keywords").array().notNull().default([]),
  metaLocale: text("meta_locale").notNull().default("en_US"),

  // Theme
  themeDefaultMode: text("theme_default_mode").notNull().default("dark"), // dark | light | system
  themeAccentColor: text("theme_accent_color").notNull().default("30 15% 35%"),
  themeRadius: text("theme_radius").notNull().default("0.25rem"),

  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// ---------------------------------------------------------------------------
// Ordered content collections
// ---------------------------------------------------------------------------
export const socialLinks = pgTable("social_links", {
  id: uuid("id").primaryKey().defaultRandom(),
  platform: text("platform").notNull(), // SocialPlatform union, validated in app layer
  url: text("url").notNull(),
  label: text("label").notNull(),
  order: integer("order").notNull().default(0),
});

export const navLinks = pgTable("nav_links", {
  id: uuid("id").primaryKey().defaultRandom(),
  label: text("label").notNull(),
  href: text("href").notNull(),
  order: integer("order").notNull().default(0),
});

export const stats = pgTable("stats", {
  id: uuid("id").primaryKey().defaultRandom(),
  label: text("label").notNull(),
  value: integer("value").notNull().default(0),
  suffix: text("suffix"),
  order: integer("order").notNull().default(0),
});

export const funFacts = pgTable("fun_facts", {
  id: uuid("id").primaryKey().defaultRandom(),
  emoji: text("emoji").notNull(),
  text: text("text").notNull(),
  order: integer("order").notNull().default(0),
});

export const timelineEntries = pgTable("timeline_entries", {
  id: uuid("id").primaryKey().defaultRandom(),
  year: text("year").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  order: integer("order").notNull().default(0),
});

export const skills = pgTable("skills", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  category: text("category").notNull(), // SkillCategory union
  level: integer("level").notNull().default(50),
  icon: text("icon"),
  yearsOfExperience: real("years_of_experience"),
  order: integer("order").notNull().default(0),
});

export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  icon: text("icon").notNull(), // ServiceIcon union
  title: text("title").notNull(),
  description: text("description").notNull(),
  technologies: text("technologies").array().notNull().default([]),
  ctaLabel: text("cta_label").notNull().default("Get in touch"),
  ctaHref: text("cta_href").notNull().default("#contact"),
  order: integer("order").notNull().default(0),
});

export const experience = pgTable("experience", {
  id: uuid("id").primaryKey().defaultRandom(),
  company: text("company").notNull(),
  companyUrl: text("company_url"),
  position: text("position").notNull(),
  location: text("location").notNull(),
  startDate: text("start_date").notNull(), // "YYYY-MM"
  endDate: text("end_date").notNull(), // "YYYY-MM" | "present"
  responsibilities: text("responsibilities").array().notNull().default([]),
  achievements: text("achievements").array().notNull().default([]),
  technologies: text("technologies").array().notNull().default([]),
  logoUrl: text("logo_url"),
  order: integer("order").notNull().default(0),
});

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  description: text("description").array().notNull().default([]),
  coverImage: text("cover_image").notNull(),
  gallery: text("gallery").array().notNull().default([]),
  videoUrl: text("video_url"),
  technologies: text("technologies").array().notNull().default([]),
  categories: text("categories").array().notNull().default([]), // ProjectCategory[]
  featured: boolean("featured").notNull().default(false),
  liveUrl: text("live_url"),
  githubUrl: text("github_url"),
  role: text("role"),
  duration: text("duration"),
  challenge: text("challenge"),
  solution: text("solution"),
  results: text("results").array().notNull().default([]),
  order: integer("order").notNull().default(0),
});

export const testimonials = pgTable("testimonials", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  company: text("company").notNull(),
  avatarUrl: text("avatar_url").notNull(),
  rating: integer("rating").notNull().default(5),
  quote: text("quote").notNull(),
  order: integer("order").notNull().default(0),
});

export const certifications = pgTable("certifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  issuer: text("issuer").notNull(),
  logoUrl: text("logo_url").notNull(),
  date: text("date").notNull(),
  credentialUrl: text("credential_url"),
  order: integer("order").notNull().default(0),
});

export const blogPosts = pgTable("blog_posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  coverImage: text("cover_image").notNull(),
  content: text("content").notNull().default(""), // Markdown/MDX body
  date: text("date").notNull(), // "YYYY-MM-DD"
  readingTime: text("reading_time").notNull().default("5 min read"),
  tags: text("tags").array().notNull().default([]),
  published: boolean("published").notNull().default(true),
  order: integer("order").notNull().default(0),
});

export type SiteSettings = typeof siteSettings.$inferSelect;
export type SocialLinkRow = typeof socialLinks.$inferSelect;
export type NavLinkRow = typeof navLinks.$inferSelect;
export type StatRow = typeof stats.$inferSelect;
export type FunFactRow = typeof funFacts.$inferSelect;
export type TimelineEntryRow = typeof timelineEntries.$inferSelect;
export type SkillRow = typeof skills.$inferSelect;
export type ServiceRow = typeof services.$inferSelect;
export type ExperienceRow = typeof experience.$inferSelect;
export type ProjectRow = typeof projects.$inferSelect;
export type TestimonialRow = typeof testimonials.$inferSelect;
export type CertificationRow = typeof certifications.$inferSelect;
export type BlogPostRow = typeof blogPosts.$inferSelect;
export type AdminUserRow = typeof adminUsers.$inferSelect;
