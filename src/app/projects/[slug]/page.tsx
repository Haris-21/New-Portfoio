import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub as Github } from "react-icons/fa6";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProjectBySlug, getAllProjectSlugs, getLayoutData } from "@/lib/portfolio-data";

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, { personal, nav }] = await Promise.all([
    getProjectBySlug(slug),
    getLayoutData(),
  ]);
  if (!project) notFound();

  return (
    <>
      <Navbar nav={nav} name={personal.initials} />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to projects
        </Link>

        <div className="flex flex-wrap gap-1.5">
          {project.categories.map((cat) => (
            <Badge key={cat} variant="primary" className="text-[10px]">
              {cat}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 text-balance font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button asChild>
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="size-4" />
                Live demo
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button variant="outline" asChild>
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <Github className="size-4" />
                View source
              </a>
            </Button>
          )}
        </div>

        <div className="relative mt-10 aspect-video overflow-hidden rounded-sm border border-border">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            sizes="768px"
            className="object-cover"
            priority
          />
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6 rounded-sm border border-border bg-surface/50 p-6 sm:grid-cols-4">
          {project.role && (
            <div>
              <p className="font-mono-ui text-[11px] uppercase text-muted-foreground">Role</p>
              <p className="mt-1 font-medium">{project.role}</p>
            </div>
          )}
          {project.duration && (
            <div>
              <p className="font-mono-ui text-[11px] uppercase text-muted-foreground">Duration</p>
              <p className="mt-1 font-medium">{project.duration}</p>
            </div>
          )}
          <div className="col-span-2">
            <p className="font-mono-ui text-[11px] uppercase text-muted-foreground">Stack</p>
            <p className="mt-1 font-medium">{project.technologies.join(", ")}</p>
          </div>
        </div>

        <article className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-display">
          {project.description.map((para, i) => (
            <p key={i} className="leading-relaxed text-muted-foreground">
              {para}
            </p>
          ))}

          {project.challenge && (
            <>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight">The challenge</h2>
              <p className="text-muted-foreground">{project.challenge}</p>
            </>
          )}

          {project.solution && (
            <>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight">The approach</h2>
              <p className="text-muted-foreground">{project.solution}</p>
            </>
          )}

          {project.results && project.results.length > 0 && (
            <>
              <h2 className="font-display text-2xl font-bold uppercase tracking-tight">The results</h2>
              <ul>
                {project.results.map((r, i) => (
                  <li key={i} className="text-muted-foreground">
                    {r}
                  </li>
                ))}
              </ul>
            </>
          )}
        </article>
      </main>
      <Footer personal={personal} nav={nav} />
    </>
  );
}
