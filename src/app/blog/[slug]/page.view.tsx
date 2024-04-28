import type { Post } from "@contents";

interface PostPageViewProps {
  post: Post;
}

export default function PostPostPageView({ post }: PostPageViewProps) {
  return (
    <article>
      <h1>{post.title}</h1>
      {/* Add your page content here */}
    </article>
  );
}
