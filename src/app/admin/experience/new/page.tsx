import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ExperienceForm } from "@/components/admin/experience-form";
import { createExperienceAction } from "../actions";

export const metadata: Metadata = { title: "New Experience" };

export default function NewExperiencePage() {
  return (
    <div>
      <Link
        href="/admin/experience"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to experience
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">New entry</h1>
      <ExperienceForm action={createExperienceAction} />
    </div>
  );
}
