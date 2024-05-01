import { type Post, posts } from "@contents";

import { SITE_METADATA } from "@/shared/constants";

import { MAX_POSTS_PER_PAGE } from "./constants";

interface Paginate<T> {
  currentPage: number;
  itemsPerPage: number;
  items: T[];
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export function getAllPosts(): Post[];
export function getAllPosts(page: number): Paginate<Post>;
export function getAllPosts(page: number, itemsPerPage?: number): Paginate<Post>;
export function getAllPosts(page?: number, itemsPerPage: number = MAX_POSTS_PER_PAGE): Post[] | Paginate<Post> {
  if (!page) return posts;

  const totalPosts = posts.length;
  const totalPages = Math.ceil(totalPosts / itemsPerPage);
  const validPage = Math.max(1, Math.min(page, totalPages)); // Ensure page is within valid range

  const startIndex = (validPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalPosts);

  const paginatedPosts = posts.slice(startIndex, endIndex);

  return {
    currentPage: validPage,
    items: paginatedPosts,
    totalItems: totalPosts,
    itemsPerPage,
    totalPages,
    hasNextPage: validPage < totalPages,
    hasPrevPage: validPage > 1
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
