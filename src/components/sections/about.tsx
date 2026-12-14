"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeader } from "@/components/shared/section-header";
import { useCountUp } from "@/hooks/use-count-up";
import type { PersonalInfo, Stat, TimelineEntry, FunFact } from "@/types/portfolio";

function StatCounter({ stat }: { stat: Stat }) {
  const { ref, value } = useCountUp(stat.value);
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="rounded-sm border border-border bg-card p-5 text-center"
    >
      <p className="font-display text-3xl font-bold sm:text-4xl">
        {value}
        {stat.suffix}
      </p>
      <p className="mt-1 font-mono-ui text-[11px] uppercase tracking-wider text-muted-foreground">{stat.label}</p>
    </div>
  );
}

interface AboutProps {
  personal: PersonalInfo;
  stats: Stat[];
  timeline: TimelineEntry[];
  funFacts: FunFact[];
}

export function About({ personal, stats, timeline, funFacts }: AboutProps) {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index={1}
          eyebrow="About"
          title="The person behind the code"
          description="A quick rundown of how I got here, what I care about, and how I actually work."
        />

        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: photo + stats + fun facts */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="relative mx-auto aspect-square w-56 overflow-hidden rounded-sm border border-border grayscale sm:w-64"
            >
              <Image
                src={personal.avatarUrl}
                alt={personal.name}
                fill
                sizes="256px"
                className="object-cover"
                priority={false}
              />
            </motion.div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <StatCounter key={stat.id} stat={stat} />
              ))}
            </div>

            <div className="mt-8 space-y-3">
              {funFacts.map((fact, i) => (
                <motion.div
                  key={fact.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-3 rounded-sm border border-border bg-surface/50 px-4 py-3 text-sm"
                >
                  <span className="text-lg leading-none">{fact.emoji}</span>
                  <span className="text-muted-foreground">{fact.text}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: bio + timeline */}
          <div>
            <div className="space-y-4">
              {personal.longBio.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="text-muted-foreground leading-relaxed"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <div className="mt-10">
              <h3 className="mb-6 font-mono-ui text-xs uppercase tracking-widest text-muted-foreground">
                A rough timeline
              </h3>
              <ol className="relative space-y-8 border-l border-border pl-6">
                {timeline.map((entry, i) => (
                  <motion.li
                    key={entry.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                    className="relative"
                  >
                    <span className="absolute -left-[29px] top-1 h-3 w-3 border-2 border-background bg-primary" />
                    <p className="font-mono-ui text-xs text-muted-foreground">{entry.year}</p>
                    <p className="mt-1 font-display text-base font-bold uppercase tracking-tight">
                      {entry.title}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {entry.description}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
