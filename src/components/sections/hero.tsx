"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socialIconMap } from "@/lib/icon-map";
import type { PersonalInfo } from "@/types/portfolio";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

function currentMonthBadge() {
  return new Date()
    .toLocaleDateString("en-US", { month: "short", year: "2-digit" })
    .replace(" ", "'")
    .toUpperCase();
}

export function Hero({ personal }: { personal: PersonalInfo }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-16 pt-28"
      aria-label="Introduction"
    >
      <div className="relative mx-auto w-full max-w-7xl px-6">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Top row: primary role label + availability/date badges */}
          <motion.div
            variants={item}
            className="mb-6 flex flex-wrap items-start justify-between gap-4"
          >
            <p className="max-w-xs font-mono-ui text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {personal.roles[0]}
            </p>
            <div className="flex flex-col items-end gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 font-mono-ui text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
                </span>
                {personal.availability.isAvailable ? "Available for hire" : "Not currently available"}
              </span>
              <span className="rounded-full bg-primary px-3.5 py-1.5 font-mono-ui text-[10px] uppercase tracking-[0.15em] text-primary-foreground">
                {currentMonthBadge()}
              </span>
            </div>
          </motion.div>

          {/* Giant name */}
          <motion.h1
            variants={item}
            className="text-hero text-balance font-display font-bold uppercase text-foreground"
          >
            {personal.name}
          </motion.h1>

          <div className="mt-8 grid gap-8 sm:grid-cols-[auto_1fr] sm:items-end sm:gap-10">
            <motion.div
              variants={item}
              className="relative hidden h-28 w-28 shrink-0 overflow-hidden rounded-sm border border-border grayscale sm:block"
            >
              <Image
                src={personal.avatarUrl}
                alt={personal.name}
                fill
                sizes="112px"
                className="object-cover"
              />
            </motion.div>

            <motion.p
              variants={item}
              className="max-w-xl text-balance text-base text-muted-foreground sm:text-lg"
            >
              {personal.bio}
            </motion.p>
          </div>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" asChild>
              <a href="#contact">
                Start a project
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={personal.resumeUrl} download>
                <Download className="size-4" />
                Résumé
              </a>
            </Button>
          </motion.div>

          {/* Socials */}
          <motion.div variants={item} className="mt-12 flex items-center gap-5">
            {personal.social.map((s) => {
              const Icon = socialIconMap[s.platform];
              return (
                <a
                  key={s.platform}
                  href={s.url}
                  target={s.platform === "email" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="size-[18px]" />
                </a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="size-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
