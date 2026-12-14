"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/admin/image-upload";
import { SubmitButton } from "@/components/admin/submit-button";
import type { CertificationFormState } from "@/app/admin/certifications/actions";
import type { CertificationRow } from "@/db/schema";

interface CertificationFormProps {
  certification?: CertificationRow;
  action: (
    prevState: CertificationFormState | undefined,
    formData: FormData
  ) => Promise<CertificationFormState>;
}

const initialState: CertificationFormState = {};

export function CertificationForm({ certification, action }: CertificationFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="max-w-[200px]">
        <ImageUpload
          name="logoUrl"
          label="Issuer logo"
          folder="certifications"
          aspect="square"
          defaultValue={certification?.logoUrl}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="name">Certification name</Label>
        <Input id="name" name="name" defaultValue={certification?.name} required />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="issuer">Issuer</Label>
          <Input id="issuer" name="issuer" defaultValue={certification?.issuer} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="date">Date (e.g. 2024)</Label>
          <Input id="date" name="date" defaultValue={certification?.date} required />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="credentialUrl">Credential URL (optional)</Label>
        <Input id="credentialUrl" name="credentialUrl" defaultValue={certification?.credentialUrl ?? ""} />
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-danger">
          {state.error}
        </p>
      )}

      <SubmitButton>{certification ? "Save changes" : "Create certification"}</SubmitButton>
    </form>
  );
}
