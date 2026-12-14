import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { Plus } from "lucide-react";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/delete-button";
import { formatDate } from "@/lib/utils";
import { deleteBlogPostAction } from "./actions";

export const metadata: Metadata = { title: "Blog posts" };

export default async function AdminBlogPage() {
  const rows = await db.select().from(blogPosts).orderBy(asc(blogPosts.order));

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-tight">Blog posts</h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} total</p>
        </div>
        <Button asChild>
          <Link href="/admin/blog/new">
            <Plus className="size-4" />
            New post
          </Link>
        </Button>
      </div>

      <div className="space-y-3">
        {rows.map((p) => (
          <div key={p.id} className="flex items-center gap-4 rounded-sm border border-border bg-card p-4">
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm border border-border">
              <Image src={p.coverImage} alt={p.title} fill sizes="96px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate font-display font-bold uppercase tracking-tight">{p.title}</h3>
                {!p.published && (
                  <Badge variant="outline" className="shrink-0 text-[10px]">
                    Draft
                  </Badge>
                )}
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {formatDate(p.date)} · /{p.slug}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/admin/blog/${p.id}`}>Edit</Link>
              </Button>
              <DeleteButton action={deleteBlogPostAction} id={p.id} itemLabel={p.title} />
            </div>
          </div>
        ))}
        {rows.length === 0 && (
          <div className="rounded-sm border border-dashed border-border py-16 text-center text-muted-foreground">
            No posts yet.
          </div>
        )}
      </div>
    </div>
  );
}
