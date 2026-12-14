"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Braces,
  FileText,
  Home,
  Layers,
  Mail,
  Moon,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { FaGithub as Github } from "react-icons/fa6";
import { useTheme } from "next-themes";
import type { NavLink, PersonalInfo, Project } from "@/types/portfolio";

const SECTION_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "#home": Home,
  "#about": User,
  "#services": Layers,
  "#skills": Braces,
  "#experience": FileText,
  "#projects": Sparkles,
  "#contact": Mail,
};

/**
 * Global command palette, toggled with Cmd/Ctrl+K. Lets keyboard users jump
 * to any section, open GitHub, or switch theme without touching the mouse.
 */
interface CommandPaletteProps {
  nav: NavLink[];
  personal: PersonalInfo;
  projects: Project[];
}

export function CommandPalette({ nav, personal, projects }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function go(href: string) {
    setOpen(false);
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(href);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[15vh] backdrop-blur-sm"
      onClick={() => setOpen(false)}
      role="presentation"
    >
      <Command
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-sm border border-border bg-card shadow-2xl"
        label="Command palette"
      >
        <div className="flex items-center border-b border-border px-4">
          <Command.Input
            autoFocus
            placeholder="Jump to a section, project, or setting…"
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-border px-1.5 py-0.5 font-mono-ui text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
            No results found.
          </Command.Empty>

          <Command.Group
            heading="Navigate"
            className="px-2 py-1.5 font-mono-ui text-[10px] uppercase tracking-widest text-muted-foreground [&_[cmdk-group-items]]:mt-1"
          >
            {nav.map((link) => {
              const Icon = SECTION_ICONS[link.href] ?? FileText;
              return (
                <Command.Item
                  key={link.href}
                  onSelect={() => go(link.href)}
                  className="flex cursor-pointer items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm data-[selected=true]:bg-surface-2"
                >
                  <Icon className="size-4 text-muted-foreground" />
                  {link.label}
                </Command.Item>
              );
            })}
          </Command.Group>

          <Command.Group
            heading="Projects"
            className="px-2 py-1.5 font-mono-ui text-[10px] uppercase tracking-widest text-muted-foreground [&_[cmdk-group-items]]:mt-1"
          >
            {projects.slice(0, 5).map((project) => (
              <Command.Item
                key={project.id}
                onSelect={() => go(`/projects/${project.slug}`)}
                className="flex cursor-pointer items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm data-[selected=true]:bg-surface-2"
              >
                <Sparkles className="size-4 text-muted-foreground" />
                {project.title}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group
            heading="Actions"
            className="px-2 py-1.5 font-mono-ui text-[10px] uppercase tracking-widest text-muted-foreground [&_[cmdk-group-items]]:mt-1"
          >
            <Command.Item
              onSelect={() => {
                setTheme("light");
                setOpen(false);
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm data-[selected=true]:bg-surface-2"
            >
              <Sun className="size-4 text-muted-foreground" />
              Switch to light theme
            </Command.Item>
            <Command.Item
              onSelect={() => {
                setTheme("dark");
                setOpen(false);
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm data-[selected=true]:bg-surface-2"
            >
              <Moon className="size-4 text-muted-foreground" />
              Switch to dark theme
            </Command.Item>
            <Command.Item
              onSelect={() => {
                window.open(
                  personal.social.find((s) => s.platform === "github")?.url,
                  "_blank"
                );
                setOpen(false);
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm data-[selected=true]:bg-surface-2"
            >
              <Github className="size-4 text-muted-foreground" />
              Open GitHub profile
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  );
}
