import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/portfolio-data";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSiteSettings();
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] }],
    sitemap: `${settings.metaUrl}/sitemap.xml`,
  };
}
