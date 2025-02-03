import { useTranslations } from 'next-intl'

import { Link } from '@/components/atoms'
import { ArrowLongRightIcon } from '@/components/atoms/icons'
import { Newsletter } from '@/components/molecules'
import { PAGES, SOCIAL_LINKS } from '@/constants'
import { ArticleCard } from '@/features/articles/components'
import { getAllArticles } from '@/features/articles/services'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.HOME,
  title: { absolute: 'Wilfried AGO - Full-stack Software Engineer' },
  description: 'I\'m a full-stack software engineer from Benin 🇧🇯. Visit my website to learn more about me and my projects',
  keywords: ['open-source', 'full-stack', 'software engineer', 'Benin', 'bio', 'developer', 'portfolio', 'development', 'android', 'web']
})

export default function HomePage() {
  const t = useTranslations('pages.home')
  const { items: articles } = getAllArticles()

  return (
    <div className="space-y-10 sm:space-y-20">
      <section id="hero" aria-label="Hero section" className="max-w-4xl space-y-6">
        <h1>{t('hero.title')}</h1>
        <p>{t('hero.description')}</p>
        <ul className="flex">
          {SOCIAL_LINKS.map((link) => (
            <li key={`hero-${link.href}`}>
              <Link
                href={link.href}
                title={link.title}
                aria-label={link.name}
                className="group flex min-h-11 min-w-11 items-center justify-center rounded-md bg-transparent p-2 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/10"
              >
                <link.icon className="size-6 fill-zinc-500 group-hover:fill-zinc-900 dark:group-hover:fill-zinc-300" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-label="Main section" className="mx-auto grid max-w-xl grid-cols-1 gap-20 lg:max-w-none lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <h2>{t('articles.title')}</h2>

          <div className="flex flex-col gap-16">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          <Link href={PAGES.BLOG} title="View more articles" className="group/link flex w-fit items-center text-sm hover:underline">
            {t('articles.view-more')}
            <ArrowLongRightIcon className="size-4 translate-x-1 transition-transform duration-200 ease-in-out group-hover/link:translate-x-2" />
          </Link>
        </div>
        <div className="flex flex-col gap-10 justify-self-end">
          <Newsletter />
        </div>
      </section>
    </div>
  )
}
