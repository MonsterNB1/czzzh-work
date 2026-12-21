import type { MetadataRoute } from "next";
import { works } from "@/data/works";
import { designs } from "@/data/designs";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths: { path: string; priority: number; freq: "weekly" | "monthly" }[] = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/works", priority: 0.9, freq: "weekly" },
    { path: "/about", priority: 0.6, freq: "monthly" },
    { path: "/contact", priority: 0.6, freq: "monthly" },
    ...Object.keys(works).map((slug) => ({
      path: `/works/${slug}`,
      priority: 0.8,
      freq: "monthly" as const,
    })),
    ...Object.keys(designs).map((slug) => ({
      path: `/works/design/${slug}`,
      priority: 0.8,
      freq: "monthly" as const,
    })),
    {
      path: "/works/design/quzhu/journal",
      priority: 0.5,
      freq: "monthly",
    },
  ];
  return paths.map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}