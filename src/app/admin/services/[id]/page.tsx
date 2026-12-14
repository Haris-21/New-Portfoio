import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { ServiceForm } from "@/components/admin/service-form";
import { updateServiceAction } from "../actions";

export const metadata: Metadata = { title: "Edit Service" };

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = await db.query.services.findFirst({ where: (s, { eq }) => eq(s.id, id) });
  if (!service) notFound();

  return (
    <div>
      <Link
        href="/admin/services"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to services
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">Edit service</h1>
      <ServiceForm service={service} action={updateServiceAction.bind(null, id)} />
    </div>
  );
}
