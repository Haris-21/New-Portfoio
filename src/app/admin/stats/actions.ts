"use server";

import { revalidatePath } from "next/cache";
import { stats } from "@/db/schema";
import { statItemSchema } from "@/lib/admin-validations";
import { saveOrderedList } from "@/lib/admin-list-save";
import type { ListEditorState } from "@/components/admin/list-editor";

export async function saveStatsAction(
  _prevState: ListEditorState | undefined,
  formData: FormData
): Promise<ListEditorState> {
  const raw = JSON.parse((formData.get("items") as string) || "[]");
  const result = await saveOrderedList(stats, statItemSchema, raw);
  if (result.error) return { error: result.error };

  revalidatePath("/");
  revalidatePath("/admin/stats");
  return { success: true };
}
