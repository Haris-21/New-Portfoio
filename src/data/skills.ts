import type { Skill } from "@/types/portfolio";

export const skills: Skill[] = [
  // Frontend
  { id: "react", name: "React", category: "Frontend", level: 96, icon: "react", yearsOfExperience: 6 },
  { id: "nextjs", name: "Next.js", category: "Frontend", level: 94, icon: "nextjs", yearsOfExperience: 5 },
  { id: "typescript", name: "TypeScript", category: "Frontend", level: 92, icon: "typescript", yearsOfExperience: 5 },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend", level: 95, icon: "tailwind", yearsOfExperience: 5 },
  { id: "framer-motion", name: "Framer Motion", category: "Frontend", level: 88, icon: "framer", yearsOfExperience: 4 },
  { id: "vue", name: "Vue.js", category: "Frontend", level: 70, icon: "vue", yearsOfExperience: 2 },

  // Backend
  { id: "nodejs", name: "Node.js", category: "Backend", level: 93, icon: "nodejs", yearsOfExperience: 6 },
  { id: "express", name: "Express", category: "Backend", level: 90, icon: "express", yearsOfExperience: 6 },
  { id: "nestjs", name: "NestJS", category: "Backend", level: 82, icon: "nestjs", yearsOfExperience: 3 },
  { id: "graphql", name: "GraphQL", category: "Backend", level: 80, icon: "graphql", yearsOfExperience: 3 },
  { id: "python", name: "Python", category: "Backend", level: 78, icon: "python", yearsOfExperience: 3 },

  // Database
  { id: "postgres", name: "PostgreSQL", category: "Database", level: 88, icon: "postgres", yearsOfExperience: 5 },
  { id: "mongodb", name: "MongoDB", category: "Database", level: 84, icon: "mongodb", yearsOfExperience: 5 },
  { id: "redis", name: "Redis", category: "Database", level: 76, icon: "redis", yearsOfExperience: 3 },
  { id: "prisma", name: "Prisma", category: "Database", level: 86, icon: "prisma", yearsOfExperience: 3 },

  // Cloud
  { id: "aws", name: "AWS", category: "Cloud", level: 80, icon: "aws", yearsOfExperience: 4 },
  { id: "vercel", name: "Vercel", category: "Cloud", level: 92, icon: "vercel", yearsOfExperience: 4 },
  { id: "docker", name: "Docker", category: "Cloud", level: 82, icon: "docker", yearsOfExperience: 4 },
  { id: "cloudflare", name: "Cloudflare", category: "Cloud", level: 74, icon: "cloudflare", yearsOfExperience: 2 },

  // Mobile
  { id: "react-native", name: "React Native", category: "Mobile", level: 72, icon: "reactNative", yearsOfExperience: 2 },
  { id: "expo", name: "Expo", category: "Mobile", level: 70, icon: "expo", yearsOfExperience: 2 },

  // AI
  { id: "openai-sdk", name: "OpenAI / Anthropic SDKs", category: "AI", level: 88, icon: "sparkles", yearsOfExperience: 2 },
  { id: "langchain", name: "LangChain", category: "AI", level: 78, icon: "link", yearsOfExperience: 2 },
  { id: "vector-db", name: "Vector Databases", category: "AI", level: 76, icon: "database", yearsOfExperience: 2 },
  { id: "prompt-eng", name: "Prompt Engineering", category: "AI", level: 90, icon: "wand", yearsOfExperience: 2 },

  // DevOps
  { id: "ci-cd", name: "CI/CD Pipelines", category: "DevOps", level: 82, icon: "workflow", yearsOfExperience: 4 },
  { id: "github-actions", name: "GitHub Actions", category: "DevOps", level: 84, icon: "github", yearsOfExperience: 4 },
  { id: "monitoring", name: "Monitoring & Observability", category: "DevOps", level: 75, icon: "activity", yearsOfExperience: 3 },

  // Tools
  { id: "git", name: "Git", category: "Tools", level: 95, icon: "git", yearsOfExperience: 7 },
  { id: "figma", name: "Figma", category: "Tools", level: 80, icon: "figma", yearsOfExperience: 4 },
  { id: "notion", name: "Notion", category: "Tools", level: 88, icon: "notion", yearsOfExperience: 5 },
];
