"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { services } from "@/db/schema";
import { serviceSchema, csvToArray } from "@/lib/admin-validations";

export interface ServiceFormState {
  error?: string;
}

export async function createServiceAction(
  _prevState: ServiceFormState | undefined,
  formData: FormData
): Promise<ServiceFormState> {
  const parsed = serviceSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(services);

  await db.insert(services).values({
    icon: data.icon,
    title: data.title,
    description: data.description,
    technologies: csvToArray(data.technologies),
    ctaLabel: data.ctaLabel,
    ctaHref: data.ctaHref,
    order: count,
  });

  revalidatePath("/");
  revalidatePath("/admin/services");
  redirect("/admin/services");
}

export async function updateServiceAction(
  id: string,
  _prevState: ServiceFormState | undefined,
  formData: FormData
): Promise<ServiceFormState> {
  const parsed = serviceSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;

  await db
    .update(services)
    .set({
      icon: data.icon,
      title: data.title,
      description: data.description,
      technologies: csvToArray(data.technologies),
      ctaLabel: data.ctaLabel,
      ctaHref: data.ctaHref,
    })
    .where(eq(services.id, id));

  revalidatePath("/");
  revalidatePath("/admin/services");
  redirect("/admin/services");
}

export async function deleteServiceAction(id: string): Promise<{ error?: string }> {
  await db.delete(services).where(eq(services.id, id));
  revalidatePath("/");
  revalidatePath("/admin/services");
  return {};
}
