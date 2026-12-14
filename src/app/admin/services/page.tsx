import type { Metadata } from "next";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db } from "@/db";
import { services } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteServiceAction } from "./actions";

export const metadata: Metadata = { title: "Services" };

export default async function AdminServicesPage() {
  const rows = await db.select().from(services).orderBy(asc(services.order));

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Services</h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} total</p>
        </div>
        <Button asChild>
          <Link href="/admin/services/new">
            <Plus className="size-4" />
            New service
          </Link>
        </Button>
      </div>

      <div className="space-y-3">
        {rows.map((s) => (
          <div key={s.id} className="flex items-center gap-4 rounded-sm border border-border bg-card p-4">
            <div className="min-w-0 flex-1">
              <h3 className="font-display font-bold uppercase tracking-tight">{s.title}</h3>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">{s.description}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/admin/services/${s.id}`}>Edit</Link>
              </Button>
              <DeleteButton action={deleteServiceAction} id={s.id} itemLabel={s.title} />
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="rounded-sm border border-dashed border-border py-16 text-center text-muted-foreground">
            No services yet.
          </div>
        )}
      </div>
    </div>
  );
}
