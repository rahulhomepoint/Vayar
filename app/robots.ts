import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/seo"

// The admin, cart, checkout and order pages carry "noindex" themselves. They must stay
// readable here, or search engines would never see it.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${siteUrl}/sitemap.xml` }
}
