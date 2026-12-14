import type { BlogPost, ThemeConfig } from "@/types/portfolio";

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "rag-pipelines-that-dont-hallucinate",
    title: "RAG Pipelines That Don't Hallucinate (As Much)",
    excerpt:
      "The retrieval step matters more than the model. Notes on chunking, re-ranking, and confidence thresholds from six production RAG builds.",
    coverImage: "/images/blog/rag-pipelines.svg",
    date: "2026-05-12",
    readingTime: "8 min read",
    tags: ["AI", "RAG", "Backend"],
  },
  {
    id: "blog-2",
    slug: "next-js-15-app-router-lessons",
    title: "What I'd Do Differently on My Next App Router Project",
    excerpt:
      "Server components, streaming, and cache invalidation lessons learned the hard way across three production Next.js migrations.",
    coverImage: "/images/blog/app-router.svg",
    date: "2026-03-02",
    readingTime: "10 min read",
    tags: ["Next.js", "React", "Performance"],
  },
  {
    id: "blog-3",
    slug: "designing-apis-third-parties-dont-hate",
    title: "Designing APIs Third-Party Developers Don't Hate",
    excerpt:
      "Versioning, error shapes, and rate-limit headers — the boring API decisions that determine whether people actually adopt your integration.",
    coverImage: "/images/blog/api-design.svg",
    date: "2026-01-18",
    readingTime: "7 min read",
    tags: ["API", "Backend", "DX"],
  },
  {
    id: "blog-4",
    slug: "offline-first-mobile-sync",
    title: "Offline-First Sync Without Losing Your Mind",
    excerpt:
      "A conflict-resolution strategy for offline-first apps that doesn't require a distributed-systems PhD to reason about.",
    coverImage: "/images/blog/offline-sync.svg",
    date: "2025-11-04",
    readingTime: "9 min read",
    tags: ["Mobile", "React Native", "Architecture"],
  },
];

export const themeConfig: ThemeConfig = {
  defaultMode: "dark",
  primaryColor: "0 0% 8%", // near-black ink (inverts to cream in dark mode via .dark override)
  accentColor: "30 15% 35%", // warm charcoal
  radius: "0.25rem",
  fontDisplay: "var(--font-display)",
  fontBody: "var(--font-body)",
  fontMono: "var(--font-mono)",
};
