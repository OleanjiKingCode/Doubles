import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Twitter from "next-auth/providers/twitter";
import { SupabaseAdapter } from "@auth/supabase-adapter";

function isValidUrl(url: string | undefined): boolean {
  if (!url) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const useSupabaseAdapter =
  isValidUrl(supabaseUrl) &&
  !!serviceKey &&
  !serviceKey.startsWith("your_");

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google, Twitter],
  ...(useSupabaseAdapter && {
    adapter: SupabaseAdapter({
      url: supabaseUrl!,
      secret: serviceKey!,
    }),
  }),
  pages: {
    signIn: "/login",
  },
  callbacks: {
    session({ session, user, token }) {
      if (session.user) {
        session.user.id = user?.id ?? token?.sub ?? "";
      }
      return session;
    },
  },
});
