"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/section-header";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { skillIconMap } from "@/lib/icon-map";
import { Code2 } from "lucide-react";
import type { Skill, SkillCategory } from "@/types/portfolio";

const CATEGORIES: SkillCategory[] = [
  "Frontend",
  "Backend",
  "Database",
  "Cloud",
  "Mobile",
  "AI",
  "DevOps",
  "Tools",
];

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const Icon = (skill.icon && skillIconMap[skill.icon]) || Code2;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
    >
      <div className="mb-1.5 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium">
          <Icon className="size-4 text-muted-foreground" />
          {skill.name}
        </span>
        <span className="font-mono-ui text-xs text-muted-foreground">{skill.level}%</span>
      </div>
      <div className="h-[3px] w-full overflow-hidden bg-surface-2">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-foreground"
        />
      </div>
    </motion.div>
  );
}

export function Skills({ skills }: { skills: Skill[] }) {
  const presentCategories = CATEGORIES.filter((c) =>
    skills.some((s) => s.category === c)
  );

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index={3}
          eyebrow="Skills"
          title="The stack, honestly rated"
          description="Self-rated, not padded — these are the tools I reach for without needing the docs open."
        />

        <Tabs defaultValue={presentCategories[0]}>
          <TabsList>
            {presentCategories.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          {presentCategories.map((cat) => (
            <TabsContent key={cat} value={cat}>
              <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {skills
                  .filter((s) => s.category === cat)
                  .map((skill, i) => (
                    <SkillBar key={skill.id} skill={skill} index={i} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Marquee of every technology used, for a quick-scan overview */}
      <div className="mask-fade-x mt-16 overflow-hidden border-y border-border bg-surface/40 py-5">
        <div className="flex w-max animate-marquee gap-10">
          {[...skills, ...skills].map((skill, i) => {
            const Icon = (skill.icon && skillIconMap[skill.icon]) || Code2;
            return (
              <span
                key={`${skill.id}-${i}`}
                className="flex items-center gap-2 font-mono-ui text-sm text-muted-foreground"
              >
                <Icon className="size-4" />
                {skill.name}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
