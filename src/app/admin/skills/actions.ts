"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { skills } from "@/db/schema";
import { skillSchema } from "@/lib/admin-validations";

export interface SkillFormState {
  error?: string;
}

export async function createSkillAction(
  _prevState: SkillFormState | undefined,
  formData: FormData
): Promise<SkillFormState> {
  const parsed = skillSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(skills);

  await db.insert(skills).values({
    name: data.name,
    category: data.category,
    level: data.level,
    icon: data.icon || null,
    yearsOfExperience: data.yearsOfExperience ?? null,
    order: count,
  });

  revalidatePath("/");
  revalidatePath("/admin/skills");
  redirect("/admin/skills");
}

export async function updateSkillAction(
  id: string,
  _prevState: SkillFormState | undefined,
  formData: FormData
): Promise<SkillFormState> {
  const parsed = skillSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;

  await db
    .update(skills)
    .set({
      name: data.name,
      category: data.category,
      level: data.level,
      icon: data.icon || null,
      yearsOfExperience: data.yearsOfExperience ?? null,
    })
    .where(eq(skills.id, id));

  revalidatePath("/");
  revalidatePath("/admin/skills");
  redirect("/admin/skills");
}

export async function deleteSkillAction(id: string): Promise<{ error?: string }> {
  await db.delete(skills).where(eq(skills.id, id));
  revalidatePath("/");
  revalidatePath("/admin/skills");
  return {};
}
