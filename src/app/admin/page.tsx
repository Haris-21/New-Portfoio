import Link from "next/link";
import { sql } from "drizzle-orm";
import { ArrowUpRight } from "lucide-react";
import { db } from "@/db";
import {
  projects,
  blogPosts,
  services,
  skills,
  experience,
  testimonials,
  certifications,
  navLinks,
  socialLinks,
  stats,
  funFacts,
  timelineEntries,
} from "@/db/schema";

const CARDS = [
  { label: "Projects", href: "/admin/projects", table: projects },
  { label: "Blog posts", href: "/admin/blog", table: blogPosts },
  { label: "Services", href: "/admin/services", table: services },
  { label: "Skills", href: "/admin/skills", table: skills },
  { label: "Experience entries", href: "/admin/experience", table: experience },
  { label: "Testimonials", href: "/admin/testimonials", table: testimonials },
  { label: "Certifications", href: "/admin/certifications", table: certifications },
  { label: "Nav links", href: "/admin/nav", table: navLinks },
  { label: "Social links", href: "/admin/social", table: socialLinks },
  { label: "Stats", href: "/admin/stats", table: stats },
  { label: "Fun facts", href: "/admin/fun-facts", table: funFacts },
  { label: "Timeline entries", href: "/admin/timeline", table: timelineEntries },
] as const;

export default async function AdminDashboardPage() {
  const counts = await Promise.all(
    CARDS.map(async (c) => {
      const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(c.table);
      return { ...c, count };
    })
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold uppercase tracking-tight">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          An overview of everything currently live on your portfolio.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {counts.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group flex items-center justify-between rounded-sm border border-border bg-card p-5 transition-colors hover:border-foreground/40"
          >
            <div>
              <p className="font-mono-ui text-[11px] uppercase tracking-wider text-muted-foreground">
                {c.label}
              </p>
              <p className="mt-1 font-display text-3xl font-bold">{c.count}</p>
            </div>
            <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-sm border border-border bg-surface/50 p-5">
        <p className="text-sm text-muted-foreground">
          Changes you make here go live on the site immediately — there&apos;s no
          separate publish step. Use each section&apos;s edit screen to
          reorder, add, or remove items; deletions ask for confirmation
          first.
        </p>
      </div>
    </div>
  );
}
