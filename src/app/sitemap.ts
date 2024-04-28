import { posts } from "@contents";
import type { MetadataRoute } from "next";

import { LINKS, PAGES } from "@/shared/constants";
import { getURL } from "@/utils/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = Object.values(PAGES).map((route) => ({
    url: getURL(LINKS.WEBSITE, route),
    lastModified: new Date().toISOString(),
    priority: route ? 0.8 : 1
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: getURL(LINKS.WEBSITE, post.permalink),
    lastModified: post.modifiedAt ?? post.publishedAt,
    priority: 0.7
  }));

  return [...routes, ...blogRoutes].sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
}
