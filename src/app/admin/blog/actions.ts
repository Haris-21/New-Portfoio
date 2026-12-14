"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { blogPostSchema, csvToArray } from "@/lib/admin-validations";
import { deleteImage } from "@/lib/upload";

export interface BlogFormState {
  error?: string;
}

export async function createBlogPostAction(
  _prevState: BlogFormState | undefined,
  formData: FormData
): Promise<BlogFormState> {
  const parsed = blogPostSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;

  const existing = await db.query.blogPosts.findFirst({ where: (b, { eq }) => eq(b.slug, data.slug) });
  if (existing) return { error: `Slug "${data.slug}" is already used by another post.` };

  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(blogPosts);

  await db.insert(blogPosts).values({
    slug: data.slug,
    title: data.title,
    excerpt: data.excerpt,
    coverImage: data.coverImage,
    content: data.content,
    date: data.date,
    readingTime: data.readingTime,
    tags: csvToArray(data.tags ?? ""),
    published: data.published,
    order: count,
  });

  revalidatePath("/");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function updateBlogPostAction(
  id: string,
  _prevState: BlogFormState | undefined,
  formData: FormData
): Promise<BlogFormState> {
  const parsed = blogPostSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the form for errors." };
  }
  const data = parsed.data;

  const conflict = await db.query.blogPosts.findFirst({
    where: (b, { eq }) => and(eq(b.slug, data.slug), ne(b.id, id)),
  });
  if (conflict) return { error: `Slug "${data.slug}" is already used by another post.` };

  const current = await db.query.blogPosts.findFirst({ where: (b, { eq }) => eq(b.id, id) });

  await db
    .update(blogPosts)
    .set({
      slug: data.slug,
      title: data.title,
      excerpt: data.excerpt,
      coverImage: data.coverImage,
      content: data.content,
      date: data.date,
      readingTime: data.readingTime,
      tags: csvToArray(data.tags ?? ""),
      published: data.published,
    })
    .where(eq(blogPosts.id, id));

  if (current && current.coverImage !== data.coverImage) await deleteImage(current.coverImage);

  revalidatePath("/");
  revalidatePath(`/blog/${data.slug}`);
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function deleteBlogPostAction(id: string): Promise<{ error?: string }> {
  const row = await db.query.blogPosts.findFirst({ where: (b, { eq }) => eq(b.id, id) });
  await db.delete(blogPosts).where(eq(blogPosts.id, id));
  if (row) await deleteImage(row.coverImage);
  revalidatePath("/");
  revalidatePath("/admin/blog");
  return {};
}
