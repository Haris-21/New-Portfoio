import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ServiceForm } from "@/components/admin/service-form";
import { createServiceAction } from "../actions";

export const metadata: Metadata = { title: "New Service" };

export default function NewServicePage() {
  return (
    <div>
      <Link
        href="/admin/services"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to services
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">New service</h1>
      <ServiceForm action={createServiceAction} />
    </div>
  );
}
