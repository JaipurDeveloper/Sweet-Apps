import type { MetadataRoute } from "next";
import { APPS_DATA, SITE_URL } from "@/data/apps";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-09";

  const appRoutes: MetadataRoute.Sitemap = APPS_DATA.flatMap((app) => [
    {
      url: `${SITE_URL}/${app.slug}.html`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/${app.slug}/private_policy.html`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/${app.slug}/refund_policy.html`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/${app.slug}/terms_and_conditions.html`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ]);

  return [
    {
      url: `${SITE_URL}/index.html`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...appRoutes,
  ];
}
