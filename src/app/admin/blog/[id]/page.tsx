import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db";
import { BlogForm } from "@/components/admin/blog-form";
import { updateBlogPostAction } from "../actions";

export const metadata: Metadata = { title: "Edit Post" };

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await db.query.blogPosts.findFirst({ where: (b, { eq }) => eq(b.id, id) });
  if (!post) notFound();

  return (
    <div>
      <Link
        href="/admin/blog"
        className="mb-6 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        Back to posts
      </Link>
      <h1 className="mb-8 font-display text-2xl font-bold uppercase tracking-tight">Edit post</h1>
      <BlogForm post={post} action={updateBlogPostAction.bind(null, id)} />
    </div>
  );
}
