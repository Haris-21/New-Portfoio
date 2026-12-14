"use server";

import { revalidatePath } from "next/cache";
import { funFacts } from "@/db/schema";
import { funFactItemSchema } from "@/lib/admin-validations";
import { saveOrderedList } from "@/lib/admin-list-save";
import type { ListEditorState } from "@/components/admin/list-editor";

export async function saveFunFactsAction(
  _prevState: ListEditorState | undefined,
  formData: FormData
): Promise<ListEditorState> {
  const raw = JSON.parse((formData.get("items") as string) || "[]");
  const result = await saveOrderedList(funFacts, funFactItemSchema, raw);
  if (result.error) return { error: result.error };

  revalidatePath("/");
  revalidatePath("/admin/fun-facts");
  return { success: true };
}
