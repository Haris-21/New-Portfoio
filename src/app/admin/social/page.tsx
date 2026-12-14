import type { Metadata } from "next";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { socialLinks } from "@/db/schema";
import { ListEditor, type FieldConfig } from "@/components/admin/list-editor";
import { saveSocialLinksAction } from "./actions";

export const metadata: Metadata = { title: "Social links" };

const PLATFORM_OPTIONS = [
  { value: "github", label: "GitHub" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "twitter", label: "Twitter / X" },
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "dribbble", label: "Dribbble" },
  { value: "medium", label: "Medium" },
  { value: "dev", label: "DEV Community" },
  { value: "website", label: "Website" },
  { value: "email", label: "Email" },
] as const;

const fields: FieldConfig[] = [
  { key: "platform", label: "Platform", type: "select", options: PLATFORM_OPTIONS },
  { key: "url", label: "URL", type: "text", placeholder: "https://github.com/you" },
  { key: "label", label: "Accessible label", type: "text", placeholder: "GitHub" },
];

export default async function AdminSocialPage() {
  const rows = await db.select().from(socialLinks).orderBy(asc(socialLinks.order));

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Social links</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Shown in the hero, footer, and contact section.
        </p>
      </div>
      <ListEditor
        initialItems={rows.map((r) => ({ platform: r.platform, url: r.url, label: r.label }))}
        fields={fields}
        action={saveSocialLinksAction}
        emptyItem={{ platform: "website", url: "", label: "" }}
        itemNoun="link"
      />
    </div>
  );
}
