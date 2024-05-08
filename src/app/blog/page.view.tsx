"use client"

import { useState } from "react"

import { Link } from "@/components/core"
import { Newsletter, Pagination } from "@/components/widgets"
import { PostCard } from "@/features/posts/components"
import { getAllPosts, getAllTags } from "@/features/posts/services"

export default function PageView() {
  const [page, setPage] = useState(1)

  const { items: posts, ...restPaginateProps } = getAllPosts(page)

  const tags = getAllTags()

  return (
    <>
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
          Writing on software design, company building, and the aerospace industry.
        </h1>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          All of my long-form thoughts on programming, leadership, product design, and more, collected in chronological order.
        </p>
      </header>
      <main className="mt-16 flex flex-col gap-10 sm:mt-20 md:flex-row">
        <section className="w-full space-y-10 lg:w-3/5">
          <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
            <div className="flex max-w-3xl flex-col space-y-16">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} variant="large" />
              ))}
            </div>
          </div>
          <Pagination resource="Post" onPageChange={(newPage) => setPage(newPage)} {...restPaginateProps} />
        </section>

        <section className="hidden space-y-10 lg:block lg:w-2/5">
          <h2 className="mx-4 text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">All tags</h2>
          <p className="mx-4 mt-4 text-base text-zinc-600 dark:text-zinc-400">Browse posts by their tags.</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
            {tags.map((tag) => (
              <li key={tag.slug}>
                <Link href={tag.permalink} className="text-sm underline">
                  {`${tag.name} (${tag.count})`}
                </Link>
              </li>
            ))}
          </ul>
          <Newsletter />
        </section>

        <section className="space-y-10 md:hidden">
          <Newsletter />
        </section>
      </main>
    </>
  )
}
