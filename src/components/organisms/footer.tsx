'use client'

import { usePathname } from 'next/navigation'

import { useTranslations } from 'next-intl'

import { METADATA, PAGES, ROUTES } from '@/constants'
import { cx } from '@/utils/cx'
import { getYear } from '@/utils/date'

import { Link } from '../atoms'

type FooterProps = React.HTMLAttributes<HTMLDivElement> & {}

export const Footer = ({ className, ...props }: FooterProps) => {
  const t = useTranslations('components.organisms.footer')

  const links = [
    {
      name: t('links.navigation.name'),
      title: t('links.navigation.title'),
      links: [
        {
          href: PAGES.HOME,
          name: t('links.navigation.home.name'),
          title: t('links.navigation.home.title')
        },
        {
          href: PAGES.ABOUT,
          name: t('links.navigation.about.name'),
          title: t('links.navigation.about.title')
        },
        {
          href: PAGES.BLOG,
          name: t('links.navigation.blog.name'),
          title: t('links.navigation.blog.title')
        },
        {
          href: PAGES.PROJECTS,
          name: t('links.navigation.projects.name'),
          title: t('links.navigation.projects.title')
        },
        {
          href: PAGES.CONTACT,
          name: t('links.navigation.contact.name'),
          title: t('links.navigation.contact.title')
        },
        {
          href: PAGES.USES,
          name: t('links.navigation.uses.name'),
          title: t('links.navigation.uses.title')
        }
      ]
    },
    {
      name: t('links.misc.name'),
      title: t('links.misc.title'),
      links: [
        {
          href: ROUTES.RSS_FEED,
          name: t('links.misc.rss.name'),
          title: t('links.misc.rss.title')
        },
        {
          href: ROUTES.SITEMAP,
          name: t('links.misc.sitemap.name'),
          title: t('links.misc.sitemap.title')
        }
      ]
    }
  ]

  const pathname = usePathname()

  return (
    <footer id="footer" className={cx('flex-none', className)} {...props}>
      <div className="sm:px-8">
        <div className="mx-auto w-full max-w-7xl lg:px-8">
          <div className="border-t border-zinc-300 dark:border-zinc-700/50">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl py-10 lg:max-w-5xl">
                <div className="flex flex-col-reverse items-center justify-between gap-6 sm:flex-row md:items-end">
                  <div className="max-w-lg">
                    <p className="text-sm">
                      Loosely designed in&nbsp;
                      <Link href="https://www.figma.com/" className="font-medium underline">Figma</Link>
                      &nbsp;and coded in&nbsp;
                      <Link href="https://code.visualstudio.com/" className="font-medium underline">Visual Studio Code</Link>
                      &nbsp;by yours truly. Built with&nbsp;
                      <Link href="https://nextjs.org/" className="font-medium underline">Next.js</Link>
                      &nbsp;and&nbsp;
                      <Link href="https://tailwindcss.com/" className="font-medium underline">Tailwind CSS</Link>
                      &nbsp;, deployed with&nbsp;
                      <Link href="https://vercel.com/" className="font-medium underline">Vercel</Link>
                      &nbsp;. All text is set in the&nbsp;
                      <Link href="https://rsms.me/inter/" className="font-medium underline">Inter</Link>
                      &nbsp;typeface.
                    </p>
                  </div>
                  <div className="flex justify-end gap-x-40 md:flex-1">
                    {links.map((group) => (
                      <div key={group.name} className="flex flex-col gap-3 sm:row-span-2">
                        <h3 title={group.title} className="m-0 select-none text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                          {group.name}
                        </h3>
                        <ul className="flex flex-col flex-wrap justify-center gap-2 gap-x-6 gap-y-1 text-sm font-medium">
                          {group.links.map((link) => (
                            <li key={`footer-${link.href}`}>
                              <Link href={link.href} title={link.title} aria-current={pathname === link.href ? 'page' : undefined} className="underline">
                                {link.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <p className="flex w-full flex-1 justify-center border-t border-zinc-300 py-6 text-xs dark:border-zinc-700/50">
                {t('copyright', { currentYear: getYear(), authorName: METADATA.author.name })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
