import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class lists safely, resolving conflicting utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format an ExperienceEntry date range like "Aug 2021 — May 2023". */
export function formatDateRange(start: string, end: string | "present") {
  const fmt = (value: string) => {
    const [year, month] = value.split("-").map(Number);
    return new Date(year, (month ?? 1) - 1).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  };
  return `${fmt(start)} — ${end === "present" ? "Present" : fmt(end)}`;
}

/** Format an ISO date string like "2026-05-12" as "May 12, 2026". */
export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** Clamp a number between min and max. */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
