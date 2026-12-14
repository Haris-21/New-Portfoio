"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Settings,
  Briefcase,
  Newspaper,
  Wrench,
  BarChart3,
  Award,
  MessageSquareQuote,
  BadgeCheck,
  Compass,
  Share2,
  ListOrdered,
  Sparkles,
  Clock,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOutAction } from "@/app/admin/actions";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/admin", icon: LayoutDashboard }],
  },
  {
    label: "Site settings",
    items: [{ label: "Personal, SEO & theme", href: "/admin/settings", icon: Settings }],
  },
  {
    label: "Content",
    items: [
      { label: "Projects", href: "/admin/projects", icon: Briefcase },
      { label: "Blog posts", href: "/admin/blog", icon: Newspaper },
      { label: "Services", href: "/admin/services", icon: Wrench },
      { label: "Skills", href: "/admin/skills", icon: BarChart3 },
      { label: "Experience", href: "/admin/experience", icon: Award },
      { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
      { label: "Certifications", href: "/admin/certifications", icon: BadgeCheck },
    ],
  },
  {
    label: "Homepage extras",
    items: [
      { label: "Navigation links", href: "/admin/nav", icon: Compass },
      { label: "Social links", href: "/admin/social", icon: Share2 },
      { label: "Stats", href: "/admin/stats", icon: ListOrdered },
      { label: "Fun facts", href: "/admin/fun-facts", icon: Sparkles },
      { label: "Timeline", href: "/admin/timeline", icon: Clock },
    ],
  },
];

export function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-surface md:flex">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link href="/admin" className="font-display text-sm font-bold uppercase tracking-[0.15em]">
          Admin
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-6">
        {NAV.map((group) => (
          <div key={group.label} className="mb-6">
            <p className="mb-2 px-3 font-mono-ui text-[10px] uppercase tracking-widest text-muted-foreground">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2.5 rounded-sm px-3 py-2 text-sm transition-colors",
                        isActive
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:bg-surface-2 hover:text-foreground"
                      )}
                    >
                      <item.icon className="size-4 shrink-0" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-4">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="mb-3 flex items-center gap-2 px-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ExternalLink className="size-3.5" />
          View live site
        </a>
        <p className="truncate px-2 text-xs text-muted-foreground">{userEmail}</p>
        <form action={signOutAction}>
          <button
            type="submit"
            className="mt-2 flex w-full items-center gap-2 rounded-sm px-2 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            <LogOut className="size-4" />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
