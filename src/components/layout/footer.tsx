"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { socialIconMap } from "@/lib/icon-map";
import type { PersonalInfo, NavLink } from "@/types/portfolio";

/** Live local-time readout, ticking every second — a small "still online" touch. */
function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    function tick() {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono-ui text-[11px] uppercase tracking-wider text-background/40">
      Local time — {time ?? "--:--:--"}
    </span>
  );
}

interface FooterProps {
  personal: PersonalInfo;
  nav: NavLink[];
}

export function Footer({ personal, nav }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <a href="#home" className="font-display text-lg font-bold uppercase tracking-tight">
              {personal.name}
            </a>
            <p className="mt-3 max-w-xs text-sm text-background/60">
              {personal.tagline}
            </p>
            <div className="mt-4">
              <LocalTime />
            </div>
          </div>

          <div>
            <h3 className="font-mono-ui text-xs uppercase tracking-widest text-background/40">
              Menu
            </h3>
            <ul className="mt-4 space-y-2">
              {nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-background/70 transition-colors hover:text-background"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-ui text-xs uppercase tracking-widest text-background/40">
              Socials
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {personal.social.map((s) => {
                const Icon = socialIconMap[s.platform];
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target={s.platform === "email" ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center border border-background/20 text-background/70 transition-colors hover:border-background/50 hover:text-background"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-background/15 pt-6 sm:flex-row">
          <p className="font-mono-ui text-xs text-background/40">
            © {year} {personal.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="flex items-center gap-1.5 font-mono-ui text-xs uppercase tracking-wider text-background/60 transition-colors hover:text-background"
          >
            Back to top
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
