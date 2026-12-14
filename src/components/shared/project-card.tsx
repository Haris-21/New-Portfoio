"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa6";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index?: number;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, index = 0, onOpen }: ProjectCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
      className="group relative flex flex-col"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative aspect-[4/3] w-full overflow-hidden border border-border text-left"
        aria-label={`Open details for ${project.title}`}
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        />
        <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center border-b border-r border-background/15 bg-foreground font-mono-ui text-xs text-background">
          {String(index + 1).padStart(2, "0")}
        </span>
        {project.featured && (
          <span className="absolute right-3 top-3 flex items-center gap-1 border border-border bg-background/80 px-2.5 py-1 font-mono-ui text-[10px] uppercase tracking-wider text-foreground backdrop-blur-sm">
            <Star className="size-3 fill-foreground" />
            Featured
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <button type="button" onClick={() => onOpen(project)} className="text-left">
            <h3 className="font-display text-lg font-bold uppercase leading-tight tracking-tight transition-opacity group-hover:opacity-70">
              {project.title}
            </h3>
          </button>
          <span className="shrink-0 border border-border px-2 py-0.5 font-mono-ui text-[10px] uppercase tracking-wider text-muted-foreground">
            {project.categories[0]}
          </span>
        </div>

        <p className="mt-1.5 text-sm text-muted-foreground">{project.summary}</p>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-mono-ui text-[10px] uppercase tracking-wider text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-4 border-t border-border pt-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 font-mono-ui text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              <ExternalLink className="size-3.5" />
              Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 font-mono-ui text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="size-3.5" />
              Source
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
