import GithubProvider from "next-auth/providers/github";
import NextAuth from "next-auth";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";

/**
 * NextAuth configuration for GitHub OAuth (single‑click login).
 * The route follows the Next.js App Router convention: the file is placed under
 * `src/app/api/auth/[...nextauth]/route.ts` so that NextAuth can handle all
 * authentication endpoints (`/api/auth/*`).
 */
export const { handlers, signIn, signOut, auth } = NextAuth({
  // 1. Provider – GitHub OAuth
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],

  // 2. Prisma adapter – stores users, accounts and sessions in PostgreSQL
  adapter: PrismaAdapter(prisma),
  secret: process.env.NEXTAUTH_SECRET,

  // 3. Callbacks – attach useful data to JWT and session objects
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
        token.githubId = account.providerAccountId;
      }
      return token;
    },
    async session({ session, token }) {
      // Include the user ID on the session object for easy access on the client
      return { ...session, user: { ...session.user, id: token.sub } };
    },
  },

  // 4. Custom pages – keep the user on our own login UI, also for errors
  pages: {
    signIn: "/login",
    error: "/login",
  },
});

// Next.js App Router expects explicit GET/POST handlers for the route.
export const GET = handlers;
export const POST = handlers;
