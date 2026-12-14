import type { Metadata } from "next";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { stats } from "@/db/schema";
import { ListEditor, type FieldConfig } from "@/components/admin/list-editor";
import { saveStatsAction } from "./actions";

export const metadata: Metadata = { title: "Stats" };

const fields: FieldConfig[] = [
  { key: "label", label: "Label", type: "text", placeholder: "Years Experience" },
  { key: "value", label: "Value", type: "number", placeholder: "6" },
  { key: "suffix", label: "Suffix (optional)", type: "text", placeholder: "+" },
];

export default async function AdminStatsPage() {
  const rows = await db.select().from(stats).orderBy(asc(stats.order));

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Stats</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The animated counters in the About section.
        </p>
      </div>
      <ListEditor
        initialItems={rows.map((r) => ({ label: r.label, value: r.value, suffix: r.suffix ?? "" }))}
        fields={fields}
        action={saveStatsAction}
        emptyItem={{ label: "", value: 0, suffix: "" }}
        itemNoun="stat"
      />
    </div>
  );
}
