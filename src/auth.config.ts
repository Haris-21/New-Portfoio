import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe half of the NextAuth config. Deliberately has NO providers and
 * NO database import — this is the file middleware.ts loads, and
 * Next.js middleware runs on the Edge Runtime, which can't run the
 * `postgres` driver (it needs Node APIs like `net`/`fs`).
 *
 * The full config — same callbacks, plus the actual Credentials provider
 * that queries the database — lives in src/auth.ts and is only ever
 * imported from Node.js-runtime code (API routes, Server Actions, Server
 * Components), never from middleware.
 */
export const authConfig: NextAuthConfig = {
  trustHost: true,
  session: { strategy: "jwt" },
  pages: { signIn: "/admin/login" },
  providers: [],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) session.user.id = token.id as string;
      return session;
    },
  },
};
