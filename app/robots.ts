import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PROTECTED_ROUTES } from "@/lib/appRoutes";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The signed-in app screens have nothing to index (visitors are sent to the login page), so don't crawl them.
      // /login and /forgot-password stay crawlable on purpose: they carry a "noindex" tag, which a crawler can only see if it may fetch them.
      disallow: ["/auth/", "/api/", ...PROTECTED_ROUTES],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
