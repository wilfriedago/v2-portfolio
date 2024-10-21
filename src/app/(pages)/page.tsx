import { Link } from '@/components/atoms'
import { Experiences, Newsletter } from '@/components/molecules'
import { PAGES, SOCIAL_LINKS } from '@/constants'
import { ArticleCard } from '@/features/articles/components'
import { getAllArticles } from '@/features/articles/services'
import { getMetadata } from '@/utils/metadata'
import { getUrl } from '@/utils/url'

export const metadata = getMetadata({
  type: 'website',
  title: { absolute: 'Wilfried AGO – Full-stack Software Engineer' },
  description: 'I\'m a full-stack software engineer from Benin 🇧🇯. Visit my website to learn more about me and my projects',
  keywords: ['open-source', 'full-stack', 'software engineer', 'benin', 'bio', 'developer', 'portfolio', 'development', 'android', 'web'],
  url: getUrl(PAGES.HOME)
})

export default function HomePage() {
  const { items: articles } = getAllArticles()

  return (
    <>
      <section aria-label="Hero section" className="max-w-4xl space-y-6">
        <h1>Full-stack software engineer, OSS contributor, and occasional blogger.</h1>
        <p>
          I’m Spencer, a software designer and entrepreneur based in New York City. I’m the founder and CEO of Planetary, where we develop
          technologies that empower regular people to explore space on their own terms.
        </p>
        <ul className="flex">
          {SOCIAL_LINKS.map((link) => (
            <li key={`hero-${link.href}`}>
              <Link
                href={link.href}
                title={link.title}
                aria-label={link.name}
                className="group flex min-h-11 min-w-11 items-center justify-center rounded-md bg-transparent p-2 hocus:bg-emerald-500/20 dark:hocus:bg-emerald-500/10"
              >
                <link.icon className="size-6 fill-zinc-500 group-hocus:fill-zinc-900 dark:group-hocus:fill-zinc-300" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-label="Main section" className="mx-auto grid max-w-xl grid-cols-1 gap-20 px-0 lg:max-w-none lg:grid-cols-2 lg:px-5">
        <div className="flex flex-col gap-10">
          <h2>Latest articles</h2>

          <div className="flex flex-col gap-16">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          <Link href={PAGES.BLOG} title="View more articles" className="mt-5 w-fit text-sm underline">
            View all articles
          </Link>
        </div>
        <div className="flex flex-col gap-10 justify-self-end">
          <Experiences />
          <Newsletter />
        </div>
      </section>
    </>
  )
}
