import { type Post, posts } from "@contents";

import { MAX_POSTS_PER_PAGE, SITE_METADATA } from "@/shared/constants";

export function getAllPosts(): Post[];
export function getAllPosts(page: number): Paginate<Post>;
export function getAllPosts(page?: number): Post[] | Paginate<Post> {
  if (!page) return posts;

  const totalPosts = posts.length;
  const totalPages = Math.ceil(totalPosts / MAX_POSTS_PER_PAGE);
  const validPage = Math.max(1, Math.min(page, totalPages)); // Ensure page is within valid range

  const nextPage = validPage < totalPages ? validPage + 1 : null;
  const prevPage = validPage > 1 ? validPage - 1 : null;

  const startIndex = (validPage - 1) * MAX_POSTS_PER_PAGE;
  const endIndex = Math.min(startIndex + MAX_POSTS_PER_PAGE, totalPosts);

  const paginatedPosts = posts.slice(startIndex, endIndex);

  return {
    currentPage: validPage,
    itemsPerPage: MAX_POSTS_PER_PAGE,
    items: paginatedPosts,
    totalItems: totalPosts,
    totalPages,
    nextPage,
    prevPage
  };
}

export function getAllPostsByTag(tag: string): Post[] {
  return posts.filter((post) => post.tags.includes(tag));
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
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
