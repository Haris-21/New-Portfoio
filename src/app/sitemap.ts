import type { MetadataRoute } from "next";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { projects, blogPosts } from "@/db/schema";
import { getSiteSettings } from "@/lib/portfolio-data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getSiteSettings();
  const base = settings.metaUrl;

  const [projectRows, blogRows] = await Promise.all([
    db.select({ slug: projects.slug }).from(projects),
    db
      .select({ slug: blogPosts.slug, date: blogPosts.date })
      .from(blogPosts)
      .where(eq(blogPosts.published, true)),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projectRows.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogRows.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
