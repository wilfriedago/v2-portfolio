import { posts } from "@contents";
import React from "react";

import { formatDate } from "@/utils/date";

import { Card, CardCta, CardDescription, CardEyebrow, CardTitle } from "../ui";

export const RecentPosts: React.FC = () => {
  const recentPublishedPosts = posts.filter((post) => !post.draft).slice(0, 3);

  return (
    <>
      <h2 className="text-zinc-900 dark:text-zinc-200">Recent posts</h2>

      {recentPublishedPosts.map((post) => (
        <Card key={post.slug} as="article">
          <CardEyebrow as="time" dateTime={post.publishedAt} decorate>
            {formatDate(post.publishedAt)}
          </CardEyebrow>
          <CardTitle href={post.permalink}>{post.title}</CardTitle>
          <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
          <CardCta>Read post</CardCta>
        </Card>
      ))}
    </>
  );
};
