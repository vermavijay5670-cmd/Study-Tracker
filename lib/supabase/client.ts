import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_URL, SUPABASE_ANON_KEY, warnIfSupabaseMissing } from "./env";

// Falls back to placeholders if env vars aren't set yet, so `next build` and local dev
// never crash before you've created a Supabase project — auth calls simply won't
// succeed until NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are real.

export function createSupabaseBrowserClient() {
  warnIfSupabaseMissing();
  return createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}
