import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { SkillForm } from "@/components/admin/skill-form";
import { updateSkillAction } from "../actions";

export const metadata: Metadata = { title: "Edit Skill" };

export default async function EditSkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const skill = await db.query.skills.findFirst({ where: (s, { eq }) => eq(s.id, id) });
  if (!skill) notFound();

  return (
    <div>
      <Link
        href="/admin/skills"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to skills
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">Edit skill</h1>
      <SkillForm skill={skill} action={updateSkillAction.bind(null, id)} />
    </div>
  );
}
