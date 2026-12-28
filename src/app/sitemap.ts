import type { MetadataRoute } from "next";
import { appPages, appPath } from "../data/appPages";
import { docs } from "../data/docs";
import { getAllPosts } from "../lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://garoono.in";
  const today = new Date().toISOString().slice(0, 10); // undated pages: the build date, like usegetup.com
  const posts = getAllPosts();
  const newestDoc = docs.map((d) => d.addedOn).sort().at(-1) ?? today;
  return [
    { url: `${base}/`, lastModified: today, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/docs/`, lastModified: newestDoc, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/products/`, lastModified: today, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/call/`, lastModified: today, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog/`, lastModified: posts[0]?.date ?? today, changeFrequency: "daily", priority: 0.9 },
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}/`, lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.7 })),
    // Glowmetry's own site (useglowmetry.com) replaced its inbuilt page, which now redirects
    ...appPages.filter((p) => p.slug !== "glowmetry").map((p) => ({ url: `${base}${appPath(p)}`, lastModified: today, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...["privacy", "terms"].map((p) => ({ url: `${base}/nini/${p}/`, lastModified: "2026-12-28", changeFrequency: "yearly" as const, priority: 0.2 })),
    ...["privacy", "terms"].map((p) => ({ url: `${base}/skybumps/${p}/`, lastModified: "2026-12-28", changeFrequency: "yearly" as const, priority: 0.2 })),
    { url: `${base}/privacy/`, lastModified: today, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms/`, lastModified: today, changeFrequency: "yearly", priority: 0.2 },
  ];
}
