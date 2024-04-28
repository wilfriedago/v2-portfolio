import { type Post, posts } from "@contents";

import { SITE_METADATA } from "@/shared/constants";

export function getPostBySlug(slug: string): { post: Post | null; index: number } {
  const post = posts.find((p) => p.slug === slug);
  return !post ? { post: null, index: -1 } : { post, index: posts.indexOf(post) };
}

export function getPrevAndNextPosts(index: number): { prevPost?: Post; nextPost?: Post } {
  return { prevPost: posts[index + 1], nextPost: posts[index - 1] };
}

export function filterPostsByTag(tag: string): Post[] {
  return posts.filter((p) => p.tags.includes(tag));
}

export function getPostStructuredData(post: Post): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    url: `${SITE_METADATA.siteUrl}${post.permalink}`,
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt,
    author: {
      "@type": "Person",
      name: SITE_METADATA.author.name,
      url: SITE_METADATA.aboutUrl
    }
  });
}
