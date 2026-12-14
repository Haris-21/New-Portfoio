"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/admin/image-upload";
import { SubmitButton } from "@/components/admin/submit-button";
import type { TestimonialFormState } from "@/app/admin/testimonials/actions";
import type { TestimonialRow } from "@/db/schema";

interface TestimonialFormProps {
  testimonial?: TestimonialRow;
  action: (
    prevState: TestimonialFormState | undefined,
    formData: FormData
  ) => Promise<TestimonialFormState>;
}

const initialState: TestimonialFormState = {};

export function TestimonialForm({ testimonial, action }: TestimonialFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="max-w-[200px]">
        <ImageUpload
          name="avatarUrl"
          label="Photo"
          folder="testimonials"
          aspect="square"
          defaultValue={testimonial?.avatarUrl}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" defaultValue={testimonial?.name} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="rating">Rating (1–5)</Label>
          <Input
            id="rating"
            name="rating"
            type="number"
            min={1}
            max={5}
            defaultValue={testimonial?.rating ?? 5}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="role">Role</Label>
          <Input id="role" name="role" defaultValue={testimonial?.role} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" defaultValue={testimonial?.company} required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="quote">Quote</Label>
        <Textarea id="quote" name="quote" defaultValue={testimonial?.quote} rows={5} required />
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-danger">
          {state.error}
        </p>
      )}

      <SubmitButton>{testimonial ? "Save changes" : "Create testimonial"}</SubmitButton>
    </form>
  );
}
