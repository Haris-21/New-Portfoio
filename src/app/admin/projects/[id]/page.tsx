import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { ProjectForm } from "@/components/admin/project-form";
import { updateProjectAction } from "../actions";

export const metadata: Metadata = { title: "Edit Project" };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await db.query.projects.findFirst({ where: (p, { eq }) => eq(p.id, id) });
  if (!project) notFound();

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
        Edit project
      </h1>
      <ProjectForm project={project} action={updateProjectAction.bind(null, id)} />
    </div>
  );
}
