import type { Metadata } from "next";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { navLinks } from "@/db/schema";
import { ListEditor, type FieldConfig } from "@/components/admin/list-editor";
import { saveNavLinksAction } from "./actions";

export const metadata: Metadata = { title: "Navigation links" };

const fields: FieldConfig[] = [
  { key: "label", label: "Label", type: "text", placeholder: "About" },
  { key: "href", label: "Link", type: "text", placeholder: "#about" },
];

export default async function AdminNavPage() {
  const rows = await db.select().from(navLinks).orderBy(asc(navLinks.order));

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold uppercase tracking-tight">
          Navigation links
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Shown in the navbar and footer, in this order. Links starting with{" "}
          <code>#</code> jump to a section on the homepage.
        </p>
      </div>
      <ListEditor
        initialItems={rows.map((r) => ({ label: r.label, href: r.href }))}
        fields={fields}
        action={saveNavLinksAction}
        emptyItem={{ label: "", href: "#" }}
        itemNoun="link"
      />
    </div>
  );
}
