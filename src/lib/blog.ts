import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { BlogPost } from "@/types/portfolio";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface BlogPostWithContent extends BlogPost {
  content: string;
}

/** Reads every .mdx file in content/blog and returns parsed frontmatter + raw content. */
export function getAllBlogPosts(): BlogPostWithContent[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));

  const posts = files.map((filename) => {
    const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf-8");
    const { data, content } = matter(raw);
    return {
      id: data.slug as string,
      slug: data.slug as string,
      title: data.title as string,
      excerpt: data.excerpt as string,
      coverImage: data.coverImage as string,
      date: data.date as string,
      readingTime: data.readingTime as string,
      tags: (data.tags as string[]) ?? [],
      content,
    } satisfies BlogPostWithContent;
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPostWithContent | undefined {
  return getAllBlogPosts().find((p) => p.slug === slug);
}
