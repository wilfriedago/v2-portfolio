'use client'

import { usePathname } from 'next/navigation'

import { useTranslations } from 'next-intl'

import { Link } from '@/components/atoms'
import { FOOTER_LINKS, METADATA } from '@/constants'
import { cx } from '@/utils/cx'
import { getYear } from '@/utils/date'

type FooterProps = React.HTMLAttributes<HTMLDivElement>

export const Footer = ({ className, ...props }: FooterProps) => {
  const t = useTranslations('component.organisms.footer')
  const pathname = usePathname()

  return (
    <footer id="footer" className={cx('mt-16 flex-none sm:mt-32', className)} {...props}>
      <div className="sm:px-8">
        <div className="mx-auto w-full max-w-7xl lg:px-8">
          <div className="border-t border-zinc-100 dark:border-zinc-700/40">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl py-10 lg:max-w-5xl">
                <div className="flex flex-col-reverse items-center justify-between gap-6 sm:flex-row md:items-end">
                  <div className="max-w-lg">
                    {/* <p className="text-sm">
                      Loosely designed in&nbsp;
                      <Link href="https://www.figma.com/" className="font-medium text-zinc-800 underline dark:text-zinc-200">Figma</Link>
                      &nbsp;and coded in&nbsp;
                      <Link href="https://code.visualstudio.com/" className="font-medium text-zinc-800 underline dark:text-zinc-200">Visual Studio Code</Link>
                      &nbsp;by yours truly. Built with&nbsp;
                      <Link href="https://nextjs.org/" className="font-medium text-zinc-800 underline dark:text-zinc-200">Next.js</Link>
                      &nbsp;and&nbsp;
                      <Link href="https://tailwindcss.com/" className="font-medium text-zinc-800 underline dark:text-zinc-200">Tailwind CSS</Link>
                      &nbsp;, deployed with&nbsp;
                      <Link href="https://vercel.com/" className="font-medium text-zinc-800 underline dark:text-zinc-200">Vercel</Link>
                      &nbsp;. All text is set in the&nbsp;
                      <Link href="https://rsms.me/inter/" className="font-medium text-zinc-800 underline dark:text-zinc-200">Inter</Link>
                      &nbsp;typeface.
                    </p> */}
                  </div>
                  <div className="flex justify-end gap-x-40 md:flex-1">
                    {FOOTER_LINKS.map((group) => (
                      <div key={group.title} className="flex flex-col gap-3 sm:row-span-2">
                        <h3 title={group.alt} className="m-0 select-none text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                          {group.title}
                        </h3>
                        <ul className="flex flex-col flex-wrap justify-center gap-2 gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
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
              <span className="flex w-full flex-1 justify-center border-t border-zinc-200 py-6 text-xs text-zinc-400 dark:border-zinc-700/40">
                {t('copyright', { currentYear: getYear(), authorName: METADATA.author.name })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
