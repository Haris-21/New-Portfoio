"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { settingsSchema, linesToArray, csvToArray } from "@/lib/admin-validations";

export interface SettingsFormState {
  error?: string;
  success?: boolean;
}

export async function updateSettingsAction(
  _prevState: SettingsFormState | undefined,
  formData: FormData
): Promise<SettingsFormState> {
  const raw = Object.fromEntries(formData.entries());

  const parsed = settingsSchema.safeParse(raw);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0];
    return { error: firstError?.message ?? "Please check the form for errors." };
  }

  const data = parsed.data;

  await db
    .insert(siteSettings)
    .values({
      id: "singleton",
      name: data.name,
      initials: data.initials,
      roles: linesToArray(data.roles),
      tagline: data.tagline,
      bio: data.bio,
      longBio: linesToArray(data.longBio),
      location: data.location,
      email: data.email,
      phone: data.phone || null,
      avatarUrl: data.avatarUrl,
      resumeUrl: data.resumeUrl,
      isAvailable: data.isAvailable,
      availabilityLabel: data.availabilityLabel,
      metaTitle: data.metaTitle,
      metaDescription: data.metaDescription,
      metaUrl: data.metaUrl,
      metaOgImage: data.metaOgImage,
      metaKeywords: csvToArray(data.metaKeywords ?? ""),
      metaLocale: data.metaLocale,
      themeDefaultMode: data.themeDefaultMode,
      themeAccentColor: data.themeAccentColor,
      themeRadius: data.themeRadius,
    })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: {
        name: data.name,
        initials: data.initials,
        roles: linesToArray(data.roles),
        tagline: data.tagline,
        bio: data.bio,
        longBio: linesToArray(data.longBio),
        location: data.location,
        email: data.email,
        phone: data.phone || null,
        avatarUrl: data.avatarUrl,
        resumeUrl: data.resumeUrl,
        isAvailable: data.isAvailable,
        availabilityLabel: data.availabilityLabel,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaUrl: data.metaUrl,
        metaOgImage: data.metaOgImage,
        metaKeywords: csvToArray(data.metaKeywords ?? ""),
        metaLocale: data.metaLocale,
        themeDefaultMode: data.themeDefaultMode,
        themeAccentColor: data.themeAccentColor,
        themeRadius: data.themeRadius,
        updatedAt: new Date(),
      },
    });

  revalidatePath("/");
  revalidatePath("/admin/settings");
  return { success: true };
}
