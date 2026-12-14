import type { Metadata } from "next";
import { db } from "@/db";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata: Metadata = { title: "Settings" };

const DEFAULT_SETTINGS = {
  id: "singleton" as const,
  name: "",
  initials: "",
  roles: [] as string[],
  tagline: "",
  bio: "",
  longBio: [] as string[],
  location: "",
  email: "",
  phone: null,
  avatarUrl: "",
  resumeUrl: "",
  isAvailable: true,
  availabilityLabel: "",
  metaTitle: "",
  metaDescription: "",
  metaUrl: "https://example.com",
  metaOgImage: "",
  metaKeywords: [] as string[],
  metaLocale: "en_US",
  themeDefaultMode: "dark",
  themeAccentColor: "30 15% 35%",
  themeRadius: "0.25rem",
  updatedAt: new Date(),
};

export default async function SettingsPage() {
  const settings =
    (await db.query.siteSettings.findFirst({ where: (s, { eq }) => eq(s.id, "singleton") })) ??
    DEFAULT_SETTINGS;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold uppercase tracking-tight">
          Settings
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Personal info, SEO metadata, and theme — everything else on the
          site that isn&apos;t a list of items.
        </p>
      </div>
      <SettingsForm settings={settings} />
    </div>
  );
}
