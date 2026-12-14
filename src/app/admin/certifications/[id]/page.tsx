import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { CertificationForm } from "@/components/admin/certification-form";
import { updateCertificationAction } from "../actions";

export const metadata: Metadata = { title: "Edit Certification" };

export default async function EditCertificationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certification = await db.query.certifications.findFirst({
    where: (c, { eq }) => eq(c.id, id),
  });
  if (!certification) notFound();

  return (
    <div>
      <Link
        href="/admin/certifications"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to certifications
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">Edit certification</h1>
      <CertificationForm
        certification={certification}
        action={updateCertificationAction.bind(null, id)}
      />
    </div>
  );
}
