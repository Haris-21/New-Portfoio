"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { testimonialSchema } from "@/lib/admin-validations";
import { deleteImage } from "@/lib/upload";

export interface TestimonialFormState {
  error?: string;
}

export async function createTestimonialAction(
  _prevState: TestimonialFormState | undefined,
  formData: FormData
): Promise<TestimonialFormState> {
  const parsed = testimonialSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(testimonials);

  await db.insert(testimonials).values({ ...data, order: count });

  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials");
}

export async function updateTestimonialAction(
  id: string,
  _prevState: TestimonialFormState | undefined,
  formData: FormData
): Promise<TestimonialFormState> {
  const parsed = testimonialSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;
  const current = await db.query.testimonials.findFirst({ where: (t, { eq }) => eq(t.id, id) });

  await db.update(testimonials).set(data).where(eq(testimonials.id, id));

  if (current && current.avatarUrl !== data.avatarUrl) await deleteImage(current.avatarUrl);

  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials");
}

export async function deleteTestimonialAction(id: string): Promise<{ error?: string }> {
  const row = await db.query.testimonials.findFirst({ where: (t, { eq }) => eq(t.id, id) });
  await db.delete(testimonials).where(eq(testimonials.id, id));
  if (row) await deleteImage(row.avatarUrl);
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  return {};
}
