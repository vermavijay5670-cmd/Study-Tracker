/**
 * Returns `raw` only if it is a plain same-site path ("/planner?x=1#top"), otherwise `fallback`.
 *
 * `?next=` comes straight from the URL, so anyone can craft a login link with it. Used as-is it
 * would let that link send a freshly logged-in person to another site ("//evil.com",
 * "https://evil.com", "/\evil.com", "/<tab>/evil.com" and "/..//evil.com" all end up off-site).
 */
export function safeNextPath(raw: string | null | undefined, fallback = "/today"): string {
  if (typeof raw !== "string" || !raw.startsWith("/") || raw.startsWith("//")) return fallback;
  // control characters (tab/newline are silently stripped by URL parsers) and backslashes
  if (/[\u0000-\u001f\u007f\\]/.test(raw)) return fallback;
  try {
    const base = "http://local.invalid";
    const url = new URL(raw, base);
    if (url.origin !== base) return fallback;
    const path = url.pathname + url.search + url.hash;
    // dot-segments can normalise into a protocol-relative path ("/..//evil.com" -> "//evil.com")
    return path.startsWith("//") ? fallback : path;
  } catch {
    return fallback;
  }
}
