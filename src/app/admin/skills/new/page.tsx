import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SkillForm } from "@/components/admin/skill-form";
import { createSkillAction } from "../actions";

export const metadata: Metadata = { title: "New Skill" };

export default function NewSkillPage() {
  return (
    <div>
      <Link
        href="/admin/skills"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to skills
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">New skill</h1>
      <SkillForm action={createSkillAction} />
    </div>
  );
}
