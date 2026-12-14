import type { Testimonial, Certification } from "@/types/portfolio";

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Sarah Chen",
    role: "CEO & Co-founder",
    company: "Northgate Financial",
    avatarUrl: "/images/testimonials/sarah-chen.svg",
    rating: 5,
    quote:
      "Arjun rebuilt our platform's architecture while we kept shipping features on top of it — I still don't know how he made that look easy. Our page load times dropped by two thirds and support tickets about slowness disappeared overnight.",
  },
  {
    id: "test-2",
    name: "Marcus Webb",
    role: "Head of Product",
    company: "Bright Loop Studio",
    avatarUrl: "/images/testimonials/marcus-webb.svg",
    rating: 5,
    quote:
      "What stood out was how few surprises there were. Every estimate held, every demo matched what we'd asked for, and the code he left behind was easy for our internal team to pick up.",
  },
  {
    id: "test-3",
    name: "Priya Sharma",
    role: "VP of Engineering",
    company: "Lumen Health",
    avatarUrl: "/images/testimonials/priya-sharma.svg",
    rating: 5,
    quote:
      "We brought Arjun in to build our first AI feature and he talked us out of the fancy version in favor of one that actually shipped. Six months later it's still the most reliable part of the product.",
  },
  {
    id: "test-4",
    name: "Daniel Osei",
    role: "Founder",
    company: "Fieldnote",
    avatarUrl: "/images/testimonials/daniel-osei.svg",
    rating: 5,
    quote:
      "Arjun understood our offline-first requirements immediately and pushed back on assumptions that would've broken in the field. The app has run in construction sites with zero signal without a single sync issue reported.",
  },
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    logoUrl: "/images/certifications/aws.svg",
    date: "2023",
    credentialUrl: "https://example.com/credential/aws-saa",
  },
  {
    id: "cert-2",
    name: "Professional Cloud Developer",
    issuer: "Google Cloud",
    logoUrl: "/images/certifications/gcp.svg",
    date: "2022",
    credentialUrl: "https://example.com/credential/gcp-dev",
  },
  {
    id: "cert-3",
    name: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta",
    logoUrl: "/images/certifications/meta.svg",
    date: "2021",
    credentialUrl: "https://example.com/credential/meta-frontend",
  },
  {
    id: "cert-4",
    name: "MongoDB Certified Developer",
    issuer: "MongoDB",
    logoUrl: "/images/certifications/mongodb.svg",
    date: "2021",
    credentialUrl: "https://example.com/credential/mongodb-dev",
  },
];
