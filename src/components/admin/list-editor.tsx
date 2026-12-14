"use client";

import { useActionState, useState } from "react";
import { useEffect } from "react";
import { toast } from "sonner";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/admin/submit-button";

export interface FieldConfig {
  key: string;
  label: string;
  type: "text" | "number" | "textarea" | "select";
  options?: readonly { value: string; label: string }[];
  placeholder?: string;
}

export interface ListEditorState {
  error?: string;
  success?: boolean;
}

interface ListEditorProps {
  initialItems: Record<string, string | number>[];
  fields: FieldConfig[];
  action: (
    prevState: ListEditorState | undefined,
    formData: FormData
  ) => Promise<ListEditorState>;
  emptyItem: Record<string, string | number>;
  itemNoun: string; // e.g. "link", "stat" — used in the add button label
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldConfig;
  value: string | number;
  onChange: (v: string) => void;
}) {
  if (field.type === "select") {
    return (
      <select
        value={value as string}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-sm border border-border bg-surface px-3 text-sm outline-none focus-visible:border-foreground"
      >
        {field.options?.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    );
  }
  if (field.type === "textarea") {
    return (
      <Textarea
        value={value as string}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        placeholder={field.placeholder}
        className="text-sm"
      />
    );
  }
  return (
    <Input
      type={field.type === "number" ? "number" : "text"}
      value={value as string | number}
      onChange={(e) => onChange(e.target.value)}
      placeholder={field.placeholder}
      className="h-10 text-sm"
    />
  );
}

export function ListEditor({
  initialItems,
  fields,
  action,
  emptyItem,
  itemNoun,
}: ListEditorProps) {
  const [items, setItems] = useState(initialItems);
  const [state, formAction] = useActionState<ListEditorState, FormData>(action, {});

  useEffect(() => {
    if (state.success) toast.success("Saved.");
    if (state.error) toast.error(state.error);
  }, [state]);

  function updateField(index: number, key: string, value: string) {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [key]: value } : item))
    );
  }

  function addItem() {
    setItems((prev) => [...prev, { ...emptyItem }]);
  }

  function removeItem(index: number) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function move(index: number, dir: -1 | 1) {
    setItems((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="items" value={JSON.stringify(items)} />

      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-start gap-3 rounded-sm border border-border bg-card p-4"
          >
            <div className="flex flex-col gap-1 pt-2">
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                aria-label="Move up"
                className="text-muted-foreground transition-colors hover:text-foreground disabled:opacity-30"
              >
                <GripVertical className="size-4" />
              </button>
            </div>

            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.key} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                  <Label className="mb-1 block text-xs text-muted-foreground">{field.label}</Label>
                  <FieldInput
                    field={field}
                    value={item[field.key] ?? ""}
                    onChange={(v) => updateField(index, field.key, v)}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => removeItem(index)}
              aria-label="Remove item"
              className="mt-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-danger/10 hover:text-danger"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}

        {items.length === 0 && (
          <div className="rounded-sm border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            Nothing here yet.
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={addItem}
          className="flex items-center gap-1.5 font-mono-ui text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
        >
          <Plus className="size-4" />
          Add {itemNoun}
        </button>
        <SubmitButton>Save all</SubmitButton>
      </div>
    </form>
  );
}
