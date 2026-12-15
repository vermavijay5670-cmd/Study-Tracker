import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Only pages worth showing in search results. (Login/forgot-password are "noindex", and the app screens need a login.)
// No lastModified/priority/changeFrequency: they'd be guesses, and search engines ignore guesses.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, { url: `${SITE_URL}/signup` }, { url: `${SITE_URL}/privacy` }];
}
