import type { ExperienceEntry } from "@/types/portfolio";

export const experience: ExperienceEntry[] = [
  {
    id: "exp-freelance",
    company: "Independent / Freelance",
    position: "Full Stack & AI Engineer",
    location: "Remote",
    startDate: "2023-06",
    endDate: "present",
    responsibilities: [
      "Partner directly with founders and product leads to scope, build, and ship full stack products",
      "Design and integrate applied-AI features including RAG assistants and structured extraction pipelines",
      "Advise early-stage teams on architecture decisions before their first hire",
    ],
    achievements: [
      "Delivered 20+ client projects with a 100% on-time delivery record",
      "Built a support assistant that cut first-response time by 68% for a SaaS client",
      "Reduced infrastructure spend by 40% for a client migrating off an over-provisioned setup",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "OpenAI SDK", "Vercel"],
  },
  {
    id: "exp-fintech",
    company: "Northgate Financial",
    companyUrl: "https://example.com",
    position: "Senior Software Engineer",
    location: "Karachi, Pakistan (Hybrid)",
    startDate: "2021-08",
    endDate: "2023-05",
    responsibilities: [
      "Led a 6-engineer team building the customer-facing web platform for a fintech product",
      "Owned the transition from a legacy monolith to a modular Next.js + microservice architecture",
      "Set frontend engineering standards including component architecture, testing, and code review",
    ],
    achievements: [
      "Migration cut median page load time from 3.8s to 1.1s",
      "Introduced a design system adopted across 4 product teams",
      "Mentored 3 junior engineers, two of whom were promoted within a year",
    ],
    technologies: ["React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Docker", "AWS"],
  },
  {
    id: "exp-agency",
    company: "Bright Loop Studio",
    companyUrl: "https://example.com",
    position: "Frontend Developer",
    location: "Karachi, Pakistan",
    startDate: "2020-01",
    endDate: "2021-07",
    responsibilities: [
      "Built marketing sites and web apps for a range of agency clients across industries",
      "Collaborated directly with designers to translate Figma files into production interfaces",
      "Introduced component-driven development practices to the team",
    ],
    achievements: [
      "Shipped 25+ client sites with an average Lighthouse performance score of 94",
      "Reduced average project delivery time by 30% after introducing a shared component library",
    ],
    technologies: ["React", "Gatsby", "JavaScript", "Sass", "Contentful"],
  },
  {
    id: "exp-startup",
    company: "Pivot Labs",
    companyUrl: "https://example.com",
    position: "Software Engineering Intern",
    location: "Karachi, Pakistan",
    startDate: "2019-06",
    endDate: "2019-12",
    responsibilities: [
      "Built internal tooling for a small product team at a seed-stage startup",
      "Fixed bugs and shipped small features in the core web application",
    ],
    achievements: [
      "First production pull request shipped in week two of the internship",
      "Converted an offer for a full-time role at the end of the internship",
    ],
    technologies: ["JavaScript", "React", "Express", "MongoDB"],
  },
];
