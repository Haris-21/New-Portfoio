import type { Metadata } from "next";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { funFacts } from "@/db/schema";
import { ListEditor, type FieldConfig } from "@/components/admin/list-editor";
import { saveFunFactsAction } from "./actions";

export const metadata: Metadata = { title: "Fun facts" };

const fields: FieldConfig[] = [
  { key: "emoji", label: "Emoji", type: "text", placeholder: "☕" },
  { key: "text", label: "Text", type: "text", placeholder: "Ships better code after the second flat white." },
];

export default async function AdminFunFactsPage() {
  const rows = await db.select().from(funFacts).orderBy(asc(funFacts.order));

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Fun facts</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          The small personality cards in the About section.
        </p>
      </div>
      <ListEditor
        initialItems={rows.map((r) => ({ emoji: r.emoji, text: r.text }))}
        fields={fields}
        action={saveFunFactsAction}
        emptyItem={{ emoji: "✨", text: "" }}
        itemNoun="fact"
      />
    </div>
  );
}
