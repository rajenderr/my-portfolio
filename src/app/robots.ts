
import type { MetadataRoute } from "next";

const siteUrl = "https://my-portfolio-xi-ruddy-84.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
