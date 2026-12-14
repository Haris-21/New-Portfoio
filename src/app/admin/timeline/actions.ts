"use server";

import { revalidatePath } from "next/cache";
import { timelineEntries } from "@/db/schema";
import { timelineItemSchema } from "@/lib/admin-validations";
import { saveOrderedList } from "@/lib/admin-list-save";
import type { ListEditorState } from "@/components/admin/list-editor";

export async function saveTimelineAction(
  _prevState: ListEditorState | undefined,
  formData: FormData
): Promise<ListEditorState> {
  const raw = JSON.parse((formData.get("items") as string) || "[]");
  const result = await saveOrderedList(timelineEntries, timelineItemSchema, raw);
  if (result.error) return { error: result.error };

  revalidatePath("/");
  revalidatePath("/admin/timeline");
  return { success: true };
}
