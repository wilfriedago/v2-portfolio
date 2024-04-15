"use client";

import { useState } from "react";

import { Button } from "@/components/ui";
import { PostCard } from "@/features/posts/components";
import { getAllPosts } from "@/features/posts/services";

export default function PageView() {
  const [page, setPage] = useState(1);

  const { items: posts, currentPage, hasNextPage, hasPrevPage, itemsPerPage, totalItems } = getAllPosts(page);

  const handleNextPage = () => {
    setPage(currentPage + 1);
  };

  const handlePrevPage = () => {
    setPage(currentPage - 1);
  };

  return (
    <section>
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
          Writing on software design, company building, and the aerospace industry.
        </h1>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          All of my long-form thoughts on programming, leadership, product design, and more, collected in chronological order.
        </p>
      </header>
      <main className="mt-16 flex gap-10 sm:mt-20">
        <div className="space-y-16 sm:space-y-20">
          <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
            <div className="flex max-w-3xl flex-col space-y-16">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} variant="large" />
              ))}
            </div>
          </div>
          <dl className="flex items-center justify-between pt-6 md:border-t md:border-zinc-100 md:dark:border-zinc-700/40">
            <p className="text-sm text-zinc-500">
              Showing <span className="font-medium">{itemsPerPage * (currentPage - 1) + 1}</span> to{" "}
              <span className="font-medium">{Math.min(itemsPerPage * currentPage, totalItems)}</span> of{" "}
              <span className="font-medium">{totalItems}</span> posts
            </p>
            <div className="flex gap-x-4">
              <Button title="Navigate to the previous page" variant="secondary" disabled={!hasPrevPage} onClick={handlePrevPage}>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="-ml-1 mt-0.5 size-5 rotate-180">
                  <path stroke="currentColor" stroke-linecap="round" strokeLinejoin="round" d="m11.5 6.5 3 3.5m0 0-3 3.5m3-3.5h-9" />
                </svg>
                Previous
              </Button>
              <Button title="Navigate to the next page" variant="secondary" disabled={!hasNextPage} onClick={handleNextPage}>
                Next
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="-mr-1 mt-0.5 size-5">
                  <path stroke="currentColor" stroke-linecap="round" strokeLinejoin="round" d="m11.5 6.5 3 3.5m0 0-3 3.5m3-3.5h-9" />
                </svg>
              </Button>
            </div>
          </dl>
        </div>
        <div>fff</div>
      </main>
    </section>
  );
}
