"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/admin/submit-button";
import type { ExperienceFormState } from "@/app/admin/experience/actions";
import type { ExperienceRow } from "@/db/schema";

interface ExperienceFormProps {
  entry?: ExperienceRow;
  action: (
    prevState: ExperienceFormState | undefined,
    formData: FormData
  ) => Promise<ExperienceFormState>;
}

const initialState: ExperienceFormState = {};

export function ExperienceForm({ entry, action }: ExperienceFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" defaultValue={entry?.company} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="companyUrl">Company URL (optional)</Label>
          <Input id="companyUrl" name="companyUrl" defaultValue={entry?.companyUrl ?? ""} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="position">Position</Label>
          <Input id="position" name="position" defaultValue={entry?.position} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="location">Location</Label>
          <Input id="location" name="location" defaultValue={entry?.location} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="startDate">Start date (YYYY-MM)</Label>
          <Input id="startDate" name="startDate" defaultValue={entry?.startDate} placeholder="2023-06" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="endDate">End date (YYYY-MM or &ldquo;present&rdquo;)</Label>
          <Input id="endDate" name="endDate" defaultValue={entry?.endDate} placeholder="present" required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="responsibilities">Responsibilities (one per line)</Label>
        <Textarea
          id="responsibilities"
          name="responsibilities"
          defaultValue={entry?.responsibilities.join("\n")}
          rows={4}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="achievements">Achievements (one per line, optional)</Label>
        <Textarea
          id="achievements"
          name="achievements"
          defaultValue={entry?.achievements.join("\n")}
          rows={3}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="technologies">Technologies (comma-separated)</Label>
        <Input
          id="technologies"
          name="technologies"
          defaultValue={entry?.technologies.join(", ")}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="logoUrl">Company logo URL (optional)</Label>
        <Input id="logoUrl" name="logoUrl" defaultValue={entry?.logoUrl ?? ""} />
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-danger">
          {state.error}
        </p>
      )}

      <SubmitButton>{entry ? "Save changes" : "Create entry"}</SubmitButton>
    </form>
  );
}
