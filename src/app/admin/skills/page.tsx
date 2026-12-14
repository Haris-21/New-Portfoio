import type { Metadata } from "next";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db } from "@/db";
import { skills } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteSkillAction } from "./actions";

export const metadata: Metadata = { title: "Skills" };

export default async function AdminSkillsPage() {
  const rows = await db.select().from(skills).orderBy(asc(skills.order));

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Skills</h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} total</p>
        </div>
        <Button asChild>
          <Link href="/admin/skills/new">
            <Plus className="size-4" />
            New skill
          </Link>
        </Button>
      </div>

      <div className="space-y-2">
        {rows.map((s) => (
          <div key={s.id} className="flex items-center gap-4 rounded-sm border border-border bg-card p-4">
            <Badge variant="outline" className="shrink-0 text-[10px]">
              {s.category}
            </Badge>
            <div className="min-w-0 flex-1">
              <h3 className="font-medium">{s.name}</h3>
            </div>
            <span className="font-mono-ui text-xs text-muted-foreground">{s.level}%</span>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/admin/skills/${s.id}`}>Edit</Link>
              </Button>
              <DeleteButton action={deleteSkillAction} id={s.id} itemLabel={s.name} />
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="rounded-sm border border-dashed border-border py-16 text-center text-muted-foreground">
            No skills yet.
          </div>
        )}
      </div>
    </div>
  );
}
