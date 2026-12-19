import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import {
  getBlogPostBySlug,
  getAllPublishedBlogSlugs,
  getLayoutData,
} from "@/lib/portfolio-data";

export async function generateStaticParams() {
  const slugs = await getAllPublishedBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, { personal, nav }] = await Promise.all([
    getBlogPostBySlug(slug),
    getLayoutData(),
  ]);
  if (!post) notFound();

  return (
    <>
      <Navbar nav={nav} name={personal.initials} />
      <main className="mx-auto max-w-2xl px-6 pb-24 pt-32">
        <Link
          href="/#blog"
          className="mb-8 inline-flex items-center gap-1.5 font-mono-ui text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to writing
        </Link>

        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="primary" className="text-[10px]">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 text-balance font-display text-3xl font-bold uppercase tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 font-mono-ui text-sm text-muted-foreground">
          {formatDate(post.date)} · {post.readingTime}
        </p>

        <div className="relative mt-8 aspect-video overflow-hidden rounded-sm border border-border">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="672px"
            className="object-cover"
            priority
          />
        </div>

        <article className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-display prose-a:text-primary">
          <MDXRemote source={post.content} />
        </article>
      </main>
      <Footer personal={personal} nav={nav} />
    </>
  );
}
