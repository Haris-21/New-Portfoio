"use client";

import { useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface DeleteButtonProps {
  action: (id: string) => Promise<{ error?: string } | void>;
  id: string;
  itemLabel: string;
}

/** Icon button that asks for confirmation, then calls a server action to delete the row. */
export function DeleteButton({ action, id, itemLabel }: DeleteButtonProps) {
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (!confirm(`Delete "${itemLabel}"? This can't be undone.`)) return;
    startTransition(async () => {
      const result = await action(id);
      if (result?.error) toast.error(result.error);
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      aria-label={`Delete ${itemLabel}`}
      className="flex h-8 w-8 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-danger/10 hover:text-danger disabled:opacity-50"
    >
      {isPending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
    </button>
  );
}
