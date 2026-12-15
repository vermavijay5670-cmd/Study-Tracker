/**
 * Supabase connection settings. Placeholders keep `next build` and local dev working before the env vars
 * exist, but at runtime a missing variable means NOBODY can log in (every request looks signed out), so
 * say so loudly in the logs instead of failing silently.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

export const supabaseConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

let warned = false;
export function warnIfSupabaseMissing() {
  if (supabaseConfigured || warned) return;
  if (process.env.NODE_ENV !== "production" || process.env.NEXT_PHASE === "phase-production-build") return;
  warned = true;
  console.error(
    "[supabase] NEXT_PUBLIC_SUPABASE_URL and/or NEXT_PUBLIC_SUPABASE_ANON_KEY are not set, so everyone will look " +
      "signed out and logins will fail. Add both in Vercel → Settings → Environment Variables, then redeploy."
  );
}
