"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { serviceIconMap } from "@/lib/icon-map";
import type { Service } from "@/types/portfolio";

export function Services({ services }: { services: Service[] }) {
  return (
    <section
      id="services"
      className="relative bg-foreground py-24 text-background sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index={2}
          eyebrow="What I do"
          title="Where I can help"
          description="Seven ways to bring me into a project — pick one, or combine them for end-to-end ownership."
          invert
        />

        <ul className="divide-y divide-background/15 border-t border-background/15">
          {services.map((service, i) => {
            const Icon = serviceIconMap[service.icon];
            return (
              <motion.li
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 7) * 0.04 }}
                className="group"
              >
                <a
                  href={service.ctaHref}
                  className="grid items-start gap-4 py-8 sm:grid-cols-[3.5rem_1fr_1.5fr] sm:gap-8 sm:py-10"
                >
                  <span className="font-mono-ui text-sm text-background/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="flex items-start gap-3">
                    <Icon className="mt-1 hidden size-5 shrink-0 text-background/50 sm:block" />
                    <h3 className="font-display text-2xl font-bold uppercase leading-none tracking-tight transition-opacity group-hover:opacity-70 sm:text-3xl">
                      {service.title}
                    </h3>
                  </div>

                  <div>
                    <p className="text-sm leading-relaxed text-background/65 sm:text-base">
                      {service.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-ui text-[11px] uppercase tracking-wider text-background/45"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-mono-ui text-xs uppercase tracking-wider text-background opacity-0 transition-opacity group-hover:opacity-100">
                      {service.ctaLabel}
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </div>
                </a>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
