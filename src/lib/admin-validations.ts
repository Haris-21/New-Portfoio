import { z } from "zod";

/** Splits a textarea's lines into a trimmed, non-empty string array. */
export const linesToArray = (value: string) =>
  value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

/** Splits a comma-separated field into a trimmed, non-empty string array. */
export const csvToArray = (value: string) =>
  value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

export const settingsSchema = z.object({
  // Personal
  name: z.string().min(1, "Name is required").max(120),
  initials: z.string().min(1, "Initials are required").max(6),
  roles: z.string().min(1, "Add at least one role (one per line)"),
  tagline: z.string().min(1, "Tagline is required").max(200),
  bio: z.string().min(1, "Bio is required").max(600),
  longBio: z.string().min(1, "Add at least one paragraph (one per line)"),
  location: z.string().min(1, "Location is required").max(120),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().max(40).optional().or(z.literal("")),
  avatarUrl: z.string().min(1, "Upload a photo"),
  resumeUrl: z.string().min(1, "Résumé URL is required"),
  isAvailable: z.enum(["true", "false"]).transform((v) => v === "true"),
  availabilityLabel: z.string().min(1).max(100),

  // SEO meta
  metaTitle: z.string().min(1, "Meta title is required").max(160),
  metaDescription: z.string().min(1, "Meta description is required").max(300),
  metaUrl: z.string().url("Enter a full URL, e.g. https://yourname.dev"),
  metaOgImage: z.string().min(1, "Upload an OG image"),
  metaKeywords: z.string().optional().default(""),
  metaLocale: z.string().min(1).max(20),

  // Theme
  themeDefaultMode: z.enum(["dark", "light", "system"]),
  themeAccentColor: z.string().min(1, "Accent color is required").max(40),
  themeRadius: z.string().min(1).max(20),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;

const PROJECT_CATEGORIES = ["React", "Next.js", "AI", "Mobile", "Backend", "Full Stack"] as const;

export const projectSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  title: z.string().min(1, "Title is required").max(160),
  summary: z.string().min(1, "Summary is required").max(300),
  description: z.string().min(1, "Add at least one paragraph (one per line)"),
  coverImage: z.string().min(1, "Upload a cover image"),
  technologies: z.string().min(1, "Add at least one technology (comma-separated)"),
  categories: z.array(z.enum(PROJECT_CATEGORIES)).min(1, "Pick at least one category"),
  featured: z.enum(["true", "false"]).transform((v) => v === "true"),
  liveUrl: z.string().url().optional().or(z.literal("")),
  githubUrl: z.string().url().optional().or(z.literal("")),
  role: z.string().max(100).optional().or(z.literal("")),
  duration: z.string().max(100).optional().or(z.literal("")),
  challenge: z.string().max(1000).optional().or(z.literal("")),
  solution: z.string().max(1000).optional().or(z.literal("")),
  results: z.string().optional().default(""),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;

const SERVICE_ICONS = [
  "frontend",
  "backend",
  "fullstack",
  "ai",
  "uiux",
  "api",
  "performance",
] as const;

export const serviceSchema = z.object({
  icon: z.enum(SERVICE_ICONS),
  title: z.string().min(1, "Title is required").max(100),
  description: z.string().min(1, "Description is required").max(500),
  technologies: z.string().min(1, "Add at least one technology (comma-separated)"),
  ctaLabel: z.string().min(1, "CTA label is required").max(60),
  ctaHref: z.string().min(1, "CTA link is required").max(200),
});

export type ServiceFormValues = z.infer<typeof serviceSchema>;

const SKILL_CATEGORIES = [
  "Frontend",
  "Backend",
  "Database",
  "Cloud",
  "Mobile",
  "AI",
  "DevOps",
  "Tools",
] as const;

export const skillSchema = z.object({
  name: z.string().min(1, "Name is required").max(60),
  category: z.enum(SKILL_CATEGORIES),
  level: z.coerce.number().int().min(0).max(100),
  icon: z.string().max(40).optional().or(z.literal("")),
  yearsOfExperience: z.preprocess(
    (val) => (val === "" || val == null ? undefined : Number(val)),
    z.number().min(0).max(50).optional()
  ),
});

export type SkillFormValues = z.infer<typeof skillSchema>;

export const experienceSchema = z.object({
  company: z.string().min(1, "Company is required").max(120),
  companyUrl: z.string().url().optional().or(z.literal("")),
  position: z.string().min(1, "Position is required").max(120),
  location: z.string().min(1, "Location is required").max(120),
  startDate: z
    .string()
    .regex(/^\d{4}-\d{2}$/, "Use YYYY-MM format, e.g. 2023-06"),
  endDate: z
    .string()
    .regex(/^(\d{4}-\d{2}|present)$/, 'Use YYYY-MM format or "present"'),
  responsibilities: z.string().min(1, "Add at least one responsibility (one per line)"),
  achievements: z.string().optional().default(""),
  technologies: z.string().min(1, "Add at least one technology (comma-separated)"),
  logoUrl: z.string().optional().or(z.literal("")),
});

export type ExperienceFormValues = z.infer<typeof experienceSchema>;

export const testimonialSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  role: z.string().min(1, "Role is required").max(100),
  company: z.string().min(1, "Company is required").max(100),
  avatarUrl: z.string().min(1, "Upload a photo"),
  rating: z.coerce.number().int().min(1).max(5),
  quote: z.string().min(1, "Quote is required").max(1000),
});

export const certificationSchema = z.object({
  name: z.string().min(1, "Name is required").max(160),
  issuer: z.string().min(1, "Issuer is required").max(100),
  logoUrl: z.string().min(1, "Upload a logo"),
  date: z.string().min(1, "Date is required").max(40),
  credentialUrl: z.string().url().optional().or(z.literal("")),
});

export const blogPostSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  title: z.string().min(1, "Title is required").max(200),
  excerpt: z.string().min(1, "Excerpt is required").max(400),
  coverImage: z.string().min(1, "Upload a cover image"),
  content: z.string().min(1, "Content is required"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
  readingTime: z.string().min(1).max(40),
  tags: z.string().optional().default(""),
  published: z.enum(["true", "false"]).transform((v) => v === "true"),
});

// --- Simple ordered-list entities (nav links, stats, fun facts, timeline,
// social links) are edited as a whole array at once — see
// components/admin/list-editor.tsx. Each item's shape is validated here. ---

export const navLinkItemSchema = z.object({
  label: z.string().min(1, "Label is required"),
  href: z.string().min(1, "Link is required"),
});

export const statItemSchema = z.object({
  label: z.string().min(1, "Label is required"),
  value: z.coerce.number().int(),
  suffix: z.string().optional().default(""),
});

export const funFactItemSchema = z.object({
  emoji: z.string().min(1, "Emoji is required"),
  text: z.string().min(1, "Text is required"),
});

export const timelineItemSchema = z.object({
  year: z.string().min(1, "Year is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
});

const SOCIAL_PLATFORMS = [
  "github",
  "linkedin",
  "twitter",
  "instagram",
  "youtube",
  "dribbble",
  "medium",
  "dev",
  "website",
  "email",
] as const;

export const socialLinkItemSchema = z.object({
  platform: z.enum(SOCIAL_PLATFORMS),
  url: z.string().min(1, "URL is required"),
  label: z.string().min(1, "Label is required"),
});
