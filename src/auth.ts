import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/db";
import { authConfig } from "./auth.config";

// Simple per-email login attempt limiter: 8 attempts / 10 minutes.
// Resets on success. Fine for a single-admin login; swap for a shared
// store (Upstash/Redis) if this ever needs to survive across multiple
// serverless instances consistently.
const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 8;
const attempts = new Map<string, { count: number; windowStart: number }>();

function isLoginRateLimited(email: string) {
  const now = Date.now();
  const entry = attempts.get(email);
  if (!entry || now - entry.windowStart > LOGIN_WINDOW_MS) {
    attempts.set(email, { count: 1, windowStart: now });
    return false;
  }
  entry.count += 1;
  return entry.count > LOGIN_MAX_ATTEMPTS;
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = (credentials?.email as string | undefined)?.trim().toLowerCase();
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;

        if (isLoginRateLimited(email)) {
          throw new Error("Too many login attempts. Try again in a few minutes.");
        }

        const user = await db.query.adminUsers.findFirst({
          where: (u, { eq }) => eq(u.email, email),
        });
        if (!user) return null;

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) return null;

        attempts.delete(email);
        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  ],
});
