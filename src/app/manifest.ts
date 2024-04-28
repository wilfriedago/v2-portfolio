import type { MetadataRoute } from "next";

import { SITE_METADATA } from "@/shared/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_METADATA.title,
    categories: ["education"],
    short_name: SITE_METADATA.title,
    description: SITE_METADATA.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fff",
    theme_color: "#fff",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon"
      }
    ]
  };
}
