import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db } from "@/db";
import { certifications } from "@/db/schema";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteCertificationAction } from "./actions";

export const metadata: Metadata = { title: "Certifications" };

export default async function AdminCertificationsPage() {
  const rows = await db.select().from(certifications).orderBy(asc(certifications.order));

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Certifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} total</p>
        </div>
        <Button asChild>
          <Link href="/admin/certifications/new">
            <Plus className="size-4" />
            New certification
          </Link>
        </Button>
      </div>

      <div className="space-y-3">
        {rows.map((c) => (
          <div key={c.id} className="flex items-center gap-4 rounded-sm border border-border bg-card p-4">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-border">
              <Image src={c.logoUrl} alt={c.issuer} fill sizes="48px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-medium">{c.name}</h3>
              <p className="text-sm text-muted-foreground">
                {c.issuer} · {c.date}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/admin/certifications/${c.id}`}>Edit</Link>
              </Button>
              <DeleteButton action={deleteCertificationAction} id={c.id} itemLabel={c.name} />
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="rounded-sm border border-dashed border-border py-16 text-center text-muted-foreground">
            No certifications yet.
          </div>
        )}
      </div>
    </div>
  );
}
