"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { formatDateRange } from "@/lib/utils";
import type { ExperienceEntry } from "@/types/portfolio";

export function Experience({ experience }: { experience: ExperienceEntry[] }) {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader
          index={4}
          eyebrow="Experience"
          title="Where I've worked"
          description="Six years across an agency, a fintech scale-up, and full-time freelance — most recent first."
        />

        <ol className="relative space-y-12 border-l border-border pl-8 sm:pl-10">
          {experience.map((role, i) => (
            <motion.li
              key={role.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative"
            >
              <span
                className={`absolute -left-[41px] top-1 h-3.5 w-3.5 border-2 border-background sm:-left-[49px] ${
                  role.endDate === "present" ? "bg-primary" : "bg-muted-foreground/60"
                }`}
              />

              <p className="font-mono-ui text-xs text-muted-foreground">
                {formatDateRange(role.startDate, role.endDate)}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-tight">
                {role.position}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {role.companyUrl ? (
                    <a href={role.companyUrl} target="_blank" rel="noreferrer" className="hover:text-primary">
                      {role.company}
                    </a>
                  ) : (
                    role.company
                  )}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="size-3.5" />
                  {role.location}
                </span>
              </div>

              <ul className="mt-4 space-y-1.5">
                {role.responsibilities.map((r, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                    {r}
                  </li>
                ))}
              </ul>

              {role.achievements.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {role.achievements.map((a, idx) => (
                    <li key={idx} className="flex gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {role.technologies.map((tech) => (
                  <Badge key={tech} variant="primary" className="text-[10px]">
                    {tech}
                  </Badge>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
