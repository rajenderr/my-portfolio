
import type { MetadataRoute } from "next";

const siteUrl = "https://my-portfolio-xi-ruddy-84.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/projects/headless-drupal-architecture`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/projects/drupal-canvas-ai-integration`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/projects/rfq-business-dashboards`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/projects/cloud-infrastructure-cicd`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
