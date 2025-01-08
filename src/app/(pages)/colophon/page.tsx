import Link from 'next/link'

import { useTranslations } from 'next-intl'

import { PAGES } from '@/constants'
import { getMetadata } from '@/utils/metadata'

export const metadata = getMetadata({
  type: 'website',
  path: PAGES.COLOPHON,
  title: 'Colophon',
  description: 'Technical details and acknowledgments about this website',
  keywords: ['technical details', 'acknowledgments', 'website', 'colophon']
})

export default function ColophonPage() {
  const t = useTranslations('page.colophon')

  return (
    <article className="prose max-w-none dark:prose-invert">
      <h1 className="mb-6">{t('title')}</h1>

      <section className="mb-8">
        <h2>{t('stack.title')}</h2>
        <p>{t('stack.description')}</p>
        <ul>
          <li>
            <strong>Framework:</strong>
            {' '}
            Next.js 14 with App Router
          </li>
          <li>
            <strong>Language:</strong>
            {' '}
            TypeScript
          </li>
          <li>
            <strong>Styling:</strong>
            {' '}
            Tailwind CSS
          </li>
          <li>
            <strong>Internationalization:</strong>
            {' '}
            next-intl
          </li>
          <li>
            <strong>Deployment:</strong>
            {' '}
            Vercel
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2>{t('opensource.title')}</h2>
        <p>{t('opensource.description')}</p>
        <p>
          {t('opensource.github')}
          {' '}
          <Link
            href="https://github.com/yourusername/yourrepo"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            GitHub
          </Link>
          .
        </p>
      </section>

      <section className="mb-8">
        <h2>{t('credits.title')}</h2>
        <ul>
          <li>
            Icons by
            <Link href="https://lucide.dev" target="_blank" rel="noopener noreferrer" className="underline">Lucide</Link>
          </li>
          <li>
            Fonts by
            <Link href="https://fonts.google.com" target="_blank" rel="noopener noreferrer" className="underline">Google Fonts</Link>
          </li>
        </ul>
      </section>
    </article>
  )
}
