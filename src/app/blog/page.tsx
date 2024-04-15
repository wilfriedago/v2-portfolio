import { SITE_METADATA } from "@/shared/constants";
import { createMetadata } from "@/utils/metadata";

import BlogPageView from "./page.view";

export const metadata = createMetadata({
  type: "website",
  title: "Blog",
  url: SITE_METADATA.blogUrl,
  description: "Blog description"
});

export default function BlogPage() {
  return <BlogPageView />;
}
