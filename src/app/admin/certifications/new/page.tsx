import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CertificationForm } from "@/components/admin/certification-form";
import { createCertificationAction } from "../actions";

export const metadata: Metadata = { title: "New Certification" };

export default function NewCertificationPage() {
  return (
    <div>
      <Link
        href="/admin/certifications"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to certifications
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">New certification</h1>
      <CertificationForm action={createCertificationAction} />
    </div>
  );
}
