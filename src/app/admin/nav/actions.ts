"use server";

import { revalidatePath } from "next/cache";
import { navLinks } from "@/db/schema";
import { navLinkItemSchema } from "@/lib/admin-validations";
import { saveOrderedList } from "@/lib/admin-list-save";
import type { ListEditorState } from "@/components/admin/list-editor";

export async function saveNavLinksAction(
  _prevState: ListEditorState | undefined,
  formData: FormData
): Promise<ListEditorState> {
  const raw = JSON.parse((formData.get("items") as string) || "[]");
  const result = await saveOrderedList(navLinks, navLinkItemSchema, raw);
  if (result.error) return { error: result.error };

  revalidatePath("/");
  revalidatePath("/admin/nav");
  return { success: true };
}
