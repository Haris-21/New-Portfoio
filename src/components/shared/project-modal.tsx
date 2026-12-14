"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa6";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
}

export function ProjectModal({ project, onOpenChange }: ProjectModalProps) {
  return (
    <Dialog open={!!project} onOpenChange={onOpenChange}>
      {project && (
        <DialogContent>
          <div className="relative aspect-video w-full overflow-hidden rounded-t-sm">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes="(min-width: 768px) 42rem, 100vw"
              className="object-cover"
            />
          </div>

          <DialogHeader>
            <div className="flex flex-wrap gap-1.5">
              {project.categories.map((cat) => (
                <Badge key={cat} variant="primary" className="text-[10px]">
                  {cat}
                </Badge>
              ))}
            </div>
            <DialogTitle>{project.title}</DialogTitle>
            <DialogDescription>{project.summary}</DialogDescription>
          </DialogHeader>

          <div className="space-y-5 px-6 pb-6">
            {project.description.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-muted-foreground">
                {para}
              </p>
            ))}

            <div className="grid grid-cols-2 gap-4 rounded-sm border border-border bg-surface-2/50 p-4 text-sm sm:grid-cols-4">
              {project.role && (
                <div>
                  <p className="font-mono-ui text-[10px] uppercase text-muted-foreground">Role</p>
                  <p className="mt-0.5 font-medium">{project.role}</p>
                </div>
              )}
              {project.duration && (
                <div>
                  <p className="font-mono-ui text-[10px] uppercase text-muted-foreground">Duration</p>
                  <p className="mt-0.5 font-medium">{project.duration}</p>
                </div>
              )}
            </div>

            <div>
              <p className="mb-2 font-mono-ui text-xs uppercase tracking-widest text-muted-foreground">
                Built with
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="outline" className="text-[10px]">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <Button size="sm" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink className="size-3.5" />
                    Live demo
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button size="sm" variant="outline" asChild>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    <Github className="size-3.5" />
                    Source
                  </a>
                </Button>
              )}
              <Button size="sm" variant="ghost" asChild>
                <Link href={`/projects/${project.slug}`}>
                  Full case study
                  <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
