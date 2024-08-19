import { Newsletter } from "@/components/molecules"
import { ArticleList } from "@/features/articles/components"
import { CategoryList } from "@/features/categories/components"
import { TagList } from "@/features/tags/components"
import { PAGES } from "@/shared/constants"
import { getMetadata } from "@/utils/metadata"
import { getUrl } from "@/utils/url"

interface BlogPageContext {
  searchParams: Record<string, string>
}

export const metadata = getMetadata({
  url: getUrl(PAGES.BLOG),
  title: "Blog",
  description: "Blog description",
  keywords: ["blog"]
})

export default function BlogPage({ searchParams }: Readonly<BlogPageContext>) {
  const tags = searchParams.tags?.split(",").filter(Boolean)
  const categories = searchParams.categories?.split(",").filter(Boolean)

  return (
    <>
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-5xl">
          Writing on software design, company building, and the aerospace industry.
        </h1>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          All of my long-form thoughts on programming, leadership, product design, and more, collected in chronological order.
        </p>
      </div>
      <div className="mx-auto flex max-w-xl justify-between gap-20 lg:max-w-none">
        <section className="space-y-10 lg:w-3/5">
          <ArticleList filteredTags={tags} filteredCategories={categories} />
        </section>

        <section className="space-y-10 lg:w-2/5">
          <CategoryList />
          <TagList filteredTags={tags} />
          <Newsletter />
        </section>
      </div>
    </>
  )
}
