"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/admin/submit-button";
import type { ServiceFormState } from "@/app/admin/services/actions";
import type { ServiceRow } from "@/db/schema";

const ICONS = [
  { value: "frontend", label: "Frontend Development" },
  { value: "backend", label: "Backend Development" },
  { value: "fullstack", label: "Full Stack Development" },
  { value: "ai", label: "AI Integration" },
  { value: "uiux", label: "UI/UX Development" },
  { value: "api", label: "API Development" },
  { value: "performance", label: "Performance Optimization" },
] as const;

interface ServiceFormProps {
  service?: ServiceRow;
  action: (
    prevState: ServiceFormState | undefined,
    formData: FormData
  ) => Promise<ServiceFormState>;
}

const initialState: ServiceFormState = {};

export function ServiceForm({ service, action }: ServiceFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="icon">Icon</Label>
        <select
          id="icon"
          name="icon"
          defaultValue={service?.icon}
          className="h-11 w-full rounded-sm border border-border bg-surface px-3.5 text-sm outline-none focus-visible:border-foreground"
          required
        >
          <option value="" disabled>
            Select an icon…
          </option>
          {ICONS.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="title">Title</Label>
        <Input id="title" name="title" defaultValue={service?.title} required />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" defaultValue={service?.description} rows={3} required />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="technologies">Technologies (comma-separated)</Label>
        <Input
          id="technologies"
          name="technologies"
          defaultValue={service?.technologies.join(", ")}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="ctaLabel">CTA label</Label>
          <Input id="ctaLabel" name="ctaLabel" defaultValue={service?.ctaLabel} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ctaHref">CTA link</Label>
          <Input id="ctaHref" name="ctaHref" defaultValue={service?.ctaHref ?? "#contact"} required />
        </div>
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-danger">
          {state.error}
        </p>
      )}

      <SubmitButton>{service ? "Save changes" : "Create service"}</SubmitButton>
    </form>
  );
}
