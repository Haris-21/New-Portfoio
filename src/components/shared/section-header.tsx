"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: number; // 1-based section number — rendered as "(01)"
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  invert?: boolean; // true when the section sits on the ink (dark) band
}

/**
 * Shared header used at the top of every major section. The numbered
 * eyebrow ("(01) ABOUT") and oversized display title are the two anchors
 * of the editorial visual identity used throughout the site.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  invert = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mb-14 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "mb-4 font-mono-ui text-xs uppercase tracking-[0.2em]",
          invert ? "text-background/50" : "text-muted-foreground"
        )}
      >
        {`(${String(index).padStart(2, "0")})`}
        <span className="mx-2">/</span>
        {eyebrow}
      </p>
      <h2 className="text-balance font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-xl text-balance text-base",
            invert ? "text-background/70" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
