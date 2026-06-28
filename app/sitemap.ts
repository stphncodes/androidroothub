import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";
import { brands } from "@/lib/data/brands";
import { blogPosts } from "@/lib/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date("2026-06-28");

  const staticRoutes = [
    "",
    "/root",
    "/unroot",
    "/remove-apps",
    "/devices",
    "/blog",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const brandRoutes = brands.map((b) => ({
    url: `${base}/devices/${b.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const modelRoutes = brands.flatMap((b) =>
    b.models.map((m) => ({
      url: `${base}/devices/${b.slug}/${m.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  const blogRoutes = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...brandRoutes, ...modelRoutes, ...blogRoutes];
}
