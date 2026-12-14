"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { experience } from "@/db/schema";
import { experienceSchema, linesToArray, csvToArray } from "@/lib/admin-validations";

export interface ExperienceFormState {
  error?: string;
}

export async function createExperienceAction(
  _prevState: ExperienceFormState | undefined,
  formData: FormData
): Promise<ExperienceFormState> {
  const parsed = experienceSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(experience);

  await db.insert(experience).values({
    company: data.company,
    companyUrl: data.companyUrl || null,
    position: data.position,
    location: data.location,
    startDate: data.startDate,
    endDate: data.endDate,
    responsibilities: linesToArray(data.responsibilities),
    achievements: linesToArray(data.achievements ?? ""),
    technologies: csvToArray(data.technologies),
    logoUrl: data.logoUrl || null,
    order: count,
  });

  revalidatePath("/");
  revalidatePath("/admin/experience");
  redirect("/admin/experience");
}

export async function updateExperienceAction(
  id: string,
  _prevState: ExperienceFormState | undefined,
  formData: FormData
): Promise<ExperienceFormState> {
  const parsed = experienceSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;

  await db
    .update(experience)
    .set({
      company: data.company,
      companyUrl: data.companyUrl || null,
      position: data.position,
      location: data.location,
      startDate: data.startDate,
      endDate: data.endDate,
      responsibilities: linesToArray(data.responsibilities),
      achievements: linesToArray(data.achievements ?? ""),
      technologies: csvToArray(data.technologies),
      logoUrl: data.logoUrl || null,
    })
    .where(eq(experience.id, id));

  revalidatePath("/");
  revalidatePath("/admin/experience");
  redirect("/admin/experience");
}

export async function deleteExperienceAction(id: string): Promise<{ error?: string }> {
  await db.delete(experience).where(eq(experience.id, id));
  revalidatePath("/");
  revalidatePath("/admin/experience");
  return {};
}
