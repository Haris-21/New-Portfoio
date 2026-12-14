import "server-only";
import type { z } from "zod";
import type { PgTable } from "drizzle-orm/pg-core";
import { db } from "@/db";

/**
 * Validates every item in `rawItems` against `schema`, then atomically
 * replaces the entire contents of `table` with the new list (in the given
 * order). Used by the simple ordered-list entities — nav links, stats, fun
 * facts, timeline, social links — where "edit the list" is simpler to
 * reason about as "replace the whole list" than per-row diffing.
 */
export async function saveOrderedList<T extends z.ZodType<Record<string, unknown>>>(
  table: PgTable,
  schema: T,
  rawItems: unknown
): Promise<{ error?: string }> {
  if (!Array.isArray(rawItems)) {
    return { error: "Invalid data submitted." };
  }

  const parsedItems: z.infer<T>[] = [];
  for (const raw of rawItems) {
    const result = schema.safeParse(raw);
    if (!result.success) {
      return { error: result.error.issues[0]?.message ?? "One of the items has invalid data." };
    }
    parsedItems.push(result.data);
  }

  await db.transaction(async (tx) => {
    await tx.delete(table);
    if (parsedItems.length > 0) {
      await tx.insert(table).values(
        parsedItems.map((item, i) => ({ ...item, order: i }))
      );
    }
  });

  return {};
}
