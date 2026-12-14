import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectForm } from "@/components/admin/project-form";
import { createProjectAction } from "../actions";

export const metadata: Metadata = { title: "New Project" };

export default function NewProjectPage() {
  return (
    <div>
      <Link
        href="/admin/projects"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to projects
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">
        New project
      </h1>
      <ProjectForm action={createProjectAction} />
    </div>
  );
}
