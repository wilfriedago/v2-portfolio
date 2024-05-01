import type { Post } from "@contents";

import { Card, CardCta, CardDescription, CardEyebrow, CardTag, CardTitle } from "@/components/ui";
import { cx } from "@/utils/cx";
import { formatDate } from "@/utils/date";

interface PostCardProps {
  post: Post;
  variant?: "default" | "large";
}

export const PostCard: React.FC<PostCardProps> = ({ post, variant = "default" }) => {
  const content = (
    <>
      <Card key={post.slug} as={variant === "large" ? "div" : "article"} className={cx(variant === "large" && "md:col-span-3")}>
        {variant === "default" && (
          <CardEyebrow as="time" dateTime={post.publishedAt} decorate>
            {formatDate(post.publishedAt)}
          </CardEyebrow>
        )}
        <CardTitle href={post.permalink}>{post.title}</CardTitle>
        <CardDescription className={cx(variant === "default" && "line-clamp-3", variant === "large" && "line-clamp-2")}>
          {post.excerpt}
        </CardDescription>
        {post.tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <CardTag key={`${post.slug}-${tag}`}>{tag}</CardTag>
            ))}
          </div>
        )}
        <CardCta>Read post</CardCta>
      </Card>
      {variant === "large" && (
        <CardEyebrow as="time" dateTime={post.publishedAt} className="mt-1 hidden md:block">
          {formatDate(post.publishedAt)}
        </CardEyebrow>
      )}
    </>
  );

  return variant === "large" ? <article className="md:grid md:grid-cols-4 md:items-baseline">{content}</article> : content;
};
