import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { ExperienceForm } from "@/components/admin/experience-form";
import { updateExperienceAction } from "../actions";

export const metadata: Metadata = { title: "Edit Experience" };

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = await db.query.experience.findFirst({ where: (e, { eq }) => eq(e.id, id) });
  if (!entry) notFound();

  return (
    <div>
      <Link
        href="/admin/experience"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to experience
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">Edit entry</h1>
      <ExperienceForm entry={entry} action={updateExperienceAction.bind(null, id)} />
    </div>
  );
}
