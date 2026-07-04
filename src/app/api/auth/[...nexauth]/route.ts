import GithubProvider from "next-auth/providers/github";
import NextAuth from "next-auth";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const { auth, signIn, signOut } = NextAuth({
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    })
  ],
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account) {
        token.accessToken = account.access_token;
        token.githubId = profile?.email;
      }
      return token;
    },

    async session({ session, user }) {
      return {
        ...session,
        user: {
          ...session.user,
          id: user.id
        }
      }
    }
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/signin"
  },

  secret: process.env.NEXTAUTH_SECRET
});

export { auth, signIn, signOut }