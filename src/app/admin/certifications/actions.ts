"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { certifications } from "@/db/schema";
import { certificationSchema } from "@/lib/admin-validations";
import { deleteImage } from "@/lib/upload";

export interface CertificationFormState {
  error?: string;
}

export async function createCertificationAction(
  _prevState: CertificationFormState | undefined,
  formData: FormData
): Promise<CertificationFormState> {
  const parsed = certificationSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(certifications);

  await db.insert(certifications).values({
    name: data.name,
    issuer: data.issuer,
    logoUrl: data.logoUrl,
    date: data.date,
    credentialUrl: data.credentialUrl || null,
    order: count,
  });

  revalidatePath("/");
  revalidatePath("/admin/certifications");
  redirect("/admin/certifications");
}

export async function updateCertificationAction(
  id: string,
  _prevState: CertificationFormState | undefined,
  formData: FormData
): Promise<CertificationFormState> {
  const parsed = certificationSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;
  const current = await db.query.certifications.findFirst({ where: (c, { eq }) => eq(c.id, id) });

  await db
    .update(certifications)
    .set({
      name: data.name,
      issuer: data.issuer,
      logoUrl: data.logoUrl,
      date: data.date,
      credentialUrl: data.credentialUrl || null,
    })
    .where(eq(certifications.id, id));

  if (current && current.logoUrl !== data.logoUrl) await deleteImage(current.logoUrl);

  revalidatePath("/");
  revalidatePath("/admin/certifications");
  redirect("/admin/certifications");
}

export async function deleteCertificationAction(id: string): Promise<{ error?: string }> {
  const row = await db.query.certifications.findFirst({ where: (c, { eq }) => eq(c.id, id) });
  await db.delete(certifications).where(eq(certifications.id, id));
  if (row) await deleteImage(row.logoUrl);
  revalidatePath("/");
  revalidatePath("/admin/certifications");
  return {};
}
