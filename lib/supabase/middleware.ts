import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_URL, SUPABASE_ANON_KEY, warnIfSupabaseMissing } from "./env";
import { isProtectedRoute } from "../appRoutes";


export async function updateSession(request: NextRequest) {
  warnIfSupabaseMissing();
  let response = NextResponse.next({ request });

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getClaims verifies the login token locally (no round trip to Supabase on every page switch); getUser is the fallback
  // for projects that still use the older shared-secret signing, where Supabase has to be asked.
  let signedIn = false;
  try {
    const { data: claimsData } = await supabase.auth.getClaims();
    signedIn = Boolean(claimsData?.claims?.sub);
  } catch {
    // Supabase unreachable: treat as signed out rather than failing the whole page request.
  }
  const path = request.nextUrl.pathname;

  // Only the real signed-in pages send a visitor to the login page. Anything else (a mistyped or old URL) is left
  // alone so it gets a proper 404 — redirecting every unknown URL to /login looks like a "soft 404" to search engines.
  if (!signedIn && isProtectedRoute(path)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (signedIn && (path === "/login" || path === "/signup")) {
    const url = request.nextUrl.clone();
    url.pathname = "/today";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}
