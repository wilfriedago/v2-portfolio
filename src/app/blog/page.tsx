import { SITE_METADATA } from "@/shared/constants";
import { createMetadata } from "@/utils/metadata";

export const metadata = createMetadata({
  type: "website",
  title: "Blog",
  url: SITE_METADATA.blogUrl,
  description: ""
});

export default function BlogPage() {
  return (
    <section>
      <h1>Blog</h1>
      {/* Add your page content here */}
    </section>
  );
}
