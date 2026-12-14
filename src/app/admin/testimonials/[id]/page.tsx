import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import { updateTestimonialAction } from "../actions";

export const metadata: Metadata = { title: "Edit Testimonial" };

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const testimonial = await db.query.testimonials.findFirst({
    where: (t, { eq }) => eq(t.id, id),
  });
  if (!testimonial) notFound();

  return (
    <div>
      <Link
        href="/admin/testimonials"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to testimonials
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">Edit testimonial</h1>
      <TestimonialForm testimonial={testimonial} action={updateTestimonialAction.bind(null, id)} />
    </div>
  );
}
