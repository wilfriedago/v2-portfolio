import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Script from "next/script"

import { getAllPosts, getPostBySlug, getPostStructuredData } from "@/features/posts/services"
import { createMetadata } from "@/utils/metadata"

import PostPageView from "./page.view"

interface PostPageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  const posts = getAllPosts()

  return posts.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: PostPageProps): Metadata {
  const post = getPostBySlug(params.slug)

  if (!post) return {}

  return createMetadata({
    type: "article",
    title: post.title,
    description: post.summary,
    tags: post.tags,
    url: post.permalink,
    publishedTime: post.publishedAt,
    modifiedTime: post.modifiedAt,
    authors: post.authors.map((author) => author.fullName!)
  })
}

export default function PostPage({ params }: Readonly<PostPageProps>) {
  const post = getPostBySlug(params.slug)

  if (!post) notFound()

  return (
    <>
      <PostPageView post={post} />
      <Script
        type="application/ld+json"
        id={`${post.slug}-structured-data`}
        dangerouslySetInnerHTML={{ __html: getPostStructuredData(post) }}
      />
    </>
  )
}
