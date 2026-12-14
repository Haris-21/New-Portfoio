import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL is not set. Copy .env.local.example to .env.local and add a Postgres connection string (Neon, Vercel Postgres, and Supabase all have free tiers)."
  );
}

// `prepare: false` is required for connection poolers (Neon, Supabase, 
// PgBouncer) commonly used on serverless platforms like Vercel.
const client = postgres(process.env.DATABASE_URL, { prepare: false });

export const db = drizzle(client, { schema });
