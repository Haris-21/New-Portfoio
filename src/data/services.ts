import type { Service } from "@/types/portfolio";

export const services: Service[] = [
  {
    id: "frontend",
    icon: "frontend",
    title: "Frontend Development",
    description:
      "Interfaces that feel instant and hold up across every screen size — built with accessibility and animation as first-class citizens, not an afterthought.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    ctaLabel: "Discuss a build",
    ctaHref: "#contact",
  },
  {
    id: "backend",
    icon: "backend",
    title: "Backend Development",
    description:
      "APIs and services designed for the traffic you'll have in a year, not just the demo you're showing tomorrow. Clean data models, sane error handling, real tests.",
    technologies: ["Node.js", "NestJS", "PostgreSQL", "Redis", "GraphQL"],
    ctaLabel: "Talk architecture",
    ctaHref: "#contact",
  },
  {
    id: "fullstack",
    icon: "fullstack",
    title: "Full Stack Development",
    description:
      "One engineer who owns the whole slice — database to deploy — so nothing gets lost in translation between a frontend team and a backend team.",
    technologies: ["Next.js", "Node.js", "Prisma", "PostgreSQL", "Vercel"],
    ctaLabel: "Start a project",
    ctaHref: "#contact",
  },
  {
    id: "ai",
    icon: "ai",
    title: "AI Integration",
    description:
      "Practical AI features — assistants, retrieval, structured extraction — designed around real cost, latency, and failure-mode constraints, not demo-day magic.",
    technologies: ["OpenAI SDK", "Anthropic SDK", "LangChain", "Vector DBs"],
    ctaLabel: "Explore an AI feature",
    ctaHref: "#contact",
  },
  {
    id: "uiux",
    icon: "uiux",
    title: "UI/UX Development",
    description:
      "From wireframe to shipped component — translating design intent into an interface that matches the mockup and still makes sense to maintain six months later.",
    technologies: ["Figma", "Tailwind CSS", "Radix UI", "Framer Motion"],
    ctaLabel: "See the process",
    ctaHref: "#contact",
  },
  {
    id: "api",
    icon: "api",
    title: "API Development",
    description:
      "REST and GraphQL APIs with documentation, versioning, and rate limiting handled from day one — built for the third-party developers who'll actually use them.",
    technologies: ["REST", "GraphQL", "OpenAPI", "tRPC"],
    ctaLabel: "Plan an API",
    ctaHref: "#contact",
  },
  {
    id: "performance",
    icon: "performance",
    title: "Performance Optimization",
    description:
      "Audits that end in a fix, not a spreadsheet. Bundle size, Core Web Vitals, render waterfalls, and database queries — measured before and after every change.",
    technologies: ["Lighthouse", "Web Vitals", "Bundle Analysis", "Query Profiling"],
    ctaLabel: "Get an audit",
    ctaHref: "#contact",
  },
];
