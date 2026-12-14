"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql, ne, and } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { projectSchema, linesToArray, csvToArray } from "@/lib/admin-validations";
import { deleteImage } from "@/lib/upload";

export interface ProjectFormState {
  error?: string;
}

function parseProjectForm(formData: FormData) {
  const raw = Object.fromEntries(formData.entries());
  return projectSchema.safeParse({
    ...raw,
    categories: formData.getAll("categories"),
  });
}

export async function createProjectAction(
  _prevState: ProjectFormState | undefined,
  formData: FormData
): Promise<ProjectFormState> {
  const parsed = parseProjectForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;

  const existing = await db.query.projects.findFirst({ where: (p, { eq }) => eq(p.slug, data.slug) });
  if (existing) {
    return { error: `Slug "${data.slug}" is already used by another project.` };
  }

  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(projects);

  await db.insert(projects).values({
    slug: data.slug,
    title: data.title,
    summary: data.summary,
    description: linesToArray(data.description),
    coverImage: data.coverImage,
    technologies: csvToArray(data.technologies),
    categories: data.categories,
    featured: data.featured,
    liveUrl: data.liveUrl || null,
    githubUrl: data.githubUrl || null,
    role: data.role || null,
    duration: data.duration || null,
    challenge: data.challenge || null,
    solution: data.solution || null,
    results: linesToArray(data.results ?? ""),
    order: count,
  });

  revalidatePath("/");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function updateProjectAction(
  id: string,
  _prevState: ProjectFormState | undefined,
  formData: FormData
): Promise<ProjectFormState> {
  const parsed = parseProjectForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;

  const slugConflict = await db.query.projects.findFirst({
    where: (p, { eq }) => and(eq(p.slug, data.slug), ne(p.id, id)),
  });
  if (slugConflict) {
    return { error: `Slug "${data.slug}" is already used by another project.` };
  }

  const current = await db.query.projects.findFirst({ where: (p, { eq }) => eq(p.id, id) });

  await db
    .update(projects)
    .set({
      slug: data.slug,
      title: data.title,
      summary: data.summary,
      description: linesToArray(data.description),
      coverImage: data.coverImage,
      technologies: csvToArray(data.technologies),
      categories: data.categories,
      featured: data.featured,
      liveUrl: data.liveUrl || null,
      githubUrl: data.githubUrl || null,
      role: data.role || null,
      duration: data.duration || null,
      challenge: data.challenge || null,
      solution: data.solution || null,
      results: linesToArray(data.results ?? ""),
    })
    .where(eq(projects.id, id));

  // Clean up the old cover image if it was replaced with a new upload.
  if (current && current.coverImage !== data.coverImage) {
    await deleteImage(current.coverImage);
  }

  revalidatePath("/");
  revalidatePath(`/projects/${data.slug}`);
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function deleteProjectAction(id: string): Promise<{ error?: string }> {
  const project = await db.query.projects.findFirst({ where: (p, { eq }) => eq(p.id, id) });
  if (!project) return { error: "Project not found." };

  await db.delete(projects).where(eq(projects.id, id));
  await deleteImage(project.coverImage);

  revalidatePath("/");
  revalidatePath("/admin/projects");
  return {};
}
