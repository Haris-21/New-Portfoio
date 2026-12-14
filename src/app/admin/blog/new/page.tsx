import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlogForm } from "@/components/admin/blog-form";
import { createBlogPostAction } from "../actions";

export const metadata: Metadata = { title: "New Post" };

export default function NewBlogPostPage() {
  return (
    <div>
      <Link
        href="/admin/blog"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to posts
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">New post</h1>
      <BlogForm action={createBlogPostAction} />
    </div>
  );
}
