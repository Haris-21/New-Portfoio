"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/admin/submit-button";
import type { SkillFormState } from "@/app/admin/skills/actions";
import type { SkillRow } from "@/db/schema";

const CATEGORIES = ["Frontend", "Backend", "Database", "Cloud", "Mobile", "AI", "DevOps", "Tools"] as const;

interface SkillFormProps {
  skill?: SkillRow;
  action: (prevState: SkillFormState | undefined, formData: FormData) => Promise<SkillFormState>;
}

const initialState: SkillFormState = {};

export function SkillForm({ skill, action }: SkillFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" defaultValue={skill?.name} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="category">Category</Label>
          <select
            id="category"
            name="category"
            defaultValue={skill?.category}
            className="h-11 w-full rounded-sm border border-border bg-surface px-3.5 text-sm outline-none focus-visible:border-foreground"
            required
          >
            <option value="" disabled>
              Select a category…
            </option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="level">Proficiency (0–100)</Label>
          <Input
            id="level"
            name="level"
            type="number"
            min={0}
            max={100}
            defaultValue={skill?.level ?? 70}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="yearsOfExperience">Years of experience (optional)</Label>
          <Input
            id="yearsOfExperience"
            name="yearsOfExperience"
            type="number"
            min={0}
            max={50}
            step="0.5"
            defaultValue={skill?.yearsOfExperience ?? ""}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="icon">Icon key (optional)</Label>
        <Input id="icon" name="icon" defaultValue={skill?.icon ?? ""} placeholder="react" />
        <p className="text-xs text-muted-foreground">
          Matches a key in <code>src/lib/icon-map.tsx</code> (e.g. react, nextjs,
          typescript, nodejs, postgres, aws). Leave blank for a generic icon.
        </p>
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-danger">
          {state.error}
        </p>
      )}

      <SubmitButton>{skill ? "Save changes" : "Create skill"}</SubmitButton>
    </form>
  );
}
