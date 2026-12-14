"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import type { Certification } from "@/types/portfolio";

export function Certifications({ certifications }: { certifications: Certification[] }) {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index={7}
          eyebrow="Certifications"
          title="Credentials worth mentioning"
          description="Formal certifications alongside the day-to-day learning that doesn't come with a badge."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.id}
              href={cert.credentialUrl}
              target={cert.credentialUrl ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group flex flex-col items-start gap-3 rounded-sm border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-foreground/40"
            >
              <div className="relative h-12 w-12 overflow-hidden rounded-sm border border-border grayscale">
                <Image src={cert.logoUrl} alt={cert.issuer} fill sizes="48px" className="object-cover" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold uppercase leading-snug tracking-tight">
                  {cert.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">{cert.issuer}</p>
              </div>
              <div className="mt-auto flex w-full items-center justify-between pt-2">
                <span className="font-mono-ui text-[11px] text-muted-foreground">
                  {cert.date}
                </span>
                {cert.credentialUrl && (
                  <ExternalLink className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground" />
                )}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
