import type { MetadataRoute } from "next";

import { getToday } from "@/utils/date";

const today = getToday();

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "about", "blog", "projects", "uses", "colophon"].map((route) => ({
    url: `https://wilfriedago.dev/${route}`,
    lastModified: today.toISOString().split("T")[0],
    priority: route ? 0.8 : 1
  }));

  return [...routes].sort((a, b) => (b.priority || 0) - (a.priority || 0));
}
