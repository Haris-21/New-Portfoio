import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { Plus, Star } from "lucide-react";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/admin/delete-button";
import { deleteProjectAction } from "./actions";

export const metadata: Metadata = { title: "Projects" };

export default async function AdminProjectsPage() {
  const rows = await db.select().from(projects).orderBy(asc(projects.order));

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase tracking-tight">
            Projects
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{rows.length} total</p>
        </div>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="size-4" />
            New project
          </Link>
        </Button>
      </div>

      <div className="space-y-3">
        {rows.map((project) => (
          <div
            key={project.id}
            className="flex items-center gap-4 rounded-sm border border-border bg-card p-4"
          >
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm border border-border">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate font-display font-bold uppercase tracking-tight">
                  {project.title}
                </h3>
                {project.featured && <Star className="size-3.5 shrink-0 fill-accent text-accent" />}
              </div>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">/{project.slug}</p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {project.categories.map((c) => (
                  <Badge key={c} variant="outline" className="text-[10px]">
                    {c}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/admin/projects/${project.id}`}>Edit</Link>
              </Button>
              <DeleteButton action={deleteProjectAction} id={project.id} itemLabel={project.title} />
            </div>
          </div>
        ))}

        {rows.length === 0 && (
          <div className="rounded-sm border border-dashed border-border py-16 text-center text-muted-foreground">
            No projects yet. Click &ldquo;New project&rdquo; to add your first one.
          </div>
        )}
      </div>
    </div>
  );
}
