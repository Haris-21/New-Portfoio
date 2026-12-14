import type { Metadata } from "next";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db } from "@/db";
import { experience } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/delete-button";
import { formatDateRange } from "@/lib/utils";
import { deleteExperienceAction } from "./actions";

export const metadata: Metadata = { title: "Experience" };

export default async function AdminExperiencePage() {
  const rows = await db.select().from(experience).orderBy(asc(experience.order));

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Experience</h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} total</p>
        </div>
        <Button asChild>
          <Link href="/admin/experience/new">
            <Plus className="size-4" />
            New entry
          </Link>
        </Button>
      </div>

      <div className="space-y-3">
        {rows.map((e) => (
          <div key={e.id} className="flex items-center gap-4 rounded-sm border border-border bg-card p-4">
            <div className="min-w-0 flex-1">
              <h3 className="font-display font-bold uppercase tracking-tight">{e.position}</h3>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {e.company} · {formatDateRange(e.startDate, e.endDate as string | "present")}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/admin/experience/${e.id}`}>Edit</Link>
              </Button>
              <DeleteButton action={deleteExperienceAction} id={e.id} itemLabel={`${e.position} at ${e.company}`} />
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="rounded-sm border border-dashed border-border py-16 text-center text-muted-foreground">
            No experience entries yet.
          </div>
        )}
      </div>
    </div>
  );
}
