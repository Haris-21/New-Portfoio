"use server";

import { revalidatePath } from "next/cache";
import { socialLinks } from "@/db/schema";
import { socialLinkItemSchema } from "@/lib/admin-validations";
import { saveOrderedList } from "@/lib/admin-list-save";
import type { ListEditorState } from "@/components/admin/list-editor";

export async function saveSocialLinksAction(
  _prevState: ListEditorState | undefined,
  formData: FormData
): Promise<ListEditorState> {
  const raw = JSON.parse((formData.get("items") as string) || "[]");
  const result = await saveOrderedList(socialLinks, socialLinkItemSchema, raw);
  if (result.error) return { error: result.error };

  revalidatePath("/");
  revalidatePath("/admin/social");
  return { success: true };
}
