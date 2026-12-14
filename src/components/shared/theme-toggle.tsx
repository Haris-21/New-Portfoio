"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MODES = ["light", "dark", "system"] as const;

/** Cycles between light / dark / system on each click; icon reflects current mode. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className={cn("rounded-full", className)}
        aria-label="Toggle theme"
      >
        <Sun className="h-[1.1rem] w-[1.1rem]" />
      </Button>
    );
  }

  const current = (theme ?? "system") as (typeof MODES)[number];
  const next = MODES[(MODES.indexOf(current) + 1) % MODES.length];

  const Icon = current === "dark" ? Moon : current === "light" ? Sun : Monitor;

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("rounded-full", className)}
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme (currently ${current})`}
      title={`Theme: ${current} — click for ${next}`}
    >
      <Icon className="h-[1.1rem] w-[1.1rem] transition-transform" />
    </Button>
  );
}
