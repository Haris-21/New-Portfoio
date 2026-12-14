import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import { createTestimonialAction } from "../actions";

export const metadata: Metadata = { title: "New Testimonial" };

export default function NewTestimonialPage() {
  return (
    <div>
      <Link
        href="/admin/testimonials"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to testimonials
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">New testimonial</h1>
      <TestimonialForm action={createTestimonialAction} />
    </div>
  );
}
