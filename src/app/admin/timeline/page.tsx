import type { Metadata } from "next";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { timelineEntries } from "@/db/schema";
import { ListEditor, type FieldConfig } from "@/components/admin/list-editor";
import { saveTimelineAction } from "./actions";

export const metadata: Metadata = { title: "Timeline" };

const fields: FieldConfig[] = [
  { key: "year", label: "Year", type: "text", placeholder: "2024" },
  { key: "title", label: "Title", type: "text", placeholder: "Started freelancing" },
  { key: "description", label: "Description", type: "textarea" },
];

export default async function AdminTimelinePage() {
  const rows = await db.select().from(timelineEntries).orderBy(asc(timelineEntries.order));

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Timeline</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The career timeline in the About section — list oldest to newest.
        </p>
      </div>
      <ListEditor
        initialItems={rows.map((r) => ({ year: r.year, title: r.title, description: r.description }))}
        fields={fields}
        action={saveTimelineAction}
        emptyItem={{ year: "", title: "", description: "" }}
        itemNoun="entry"
      />
    </div>
  );
}
