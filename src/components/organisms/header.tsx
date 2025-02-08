import { useTranslations } from 'next-intl'

import { PAGES } from '@/constants'
import { cx } from '@/utils/cx'

import { Logo, Navbar, ThemeSwitch } from '../molecules'

type HeaderProps = React.HTMLAttributes<HTMLDivElement>

export const Header = ({ className, ...props }: HeaderProps) => {
  const t = useTranslations('components.organisms.header')

  const links = [
    {
      href: PAGES.ABOUT,
      name: t('links.about.name'),
      title: t('links.about.title')
    },
    {
      href: PAGES.PROJECTS,
      name: t('links.projects.name'),
      title: t('links.projects.title')
    },
    {
      href: PAGES.BLOG,
      name: t('links.blog.name'),
      title: t('links.blog.title')
    },
    {
      href: PAGES.USES,
      name: t('links.uses.name'),
      title: t('links.uses.title')
    }
  ]

  return (
    <header id="header" className={cx('pointer-events-none relative z-50 flex flex-none flex-col', className)} {...props}>
      <div className="dark:bg-zinc-950/50 dark:text-zinc-200 py-2 text-center font-mono text-xs text-zinc-950 bg-zinc-50">
        {t('banner')}
      </div>

      <div className="top-0 z-10 h-16 pt-6">
        <div className="top-6 w-full sm:px-8">
          <div className="mx-auto w-full max-w-screen-xl lg:px-8">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl lg:max-w-6xl">
                <nav className="relative flex gap-4">
                  <div className="flex flex-1">
                    <div className="pointer-events-auto flex size-10 items-center justify-center rounded-full p-0.5 transition-all duration-300 hocus:ring-emerald-500/20 dark:ring-2 dark:ring-white/10 dark:hocus:ring-emerald-500/20">
                      <Logo />
                    </div>
                  </div>

                  <div className="flex flex-1 justify-center">
                    <div className="pointer-events-auto hidden justify-end md:flex md:justify-center">
                      <Navbar items={links} />
                    </div>
                  </div>

                  <div className="flex justify-end gap-x-4 md:flex-1">
                    <div className="pointer-events-auto flex size-10 items-center justify-center rounded-full p-0.5 ring-2 ring-zinc-950/10 transition-all duration-300 hocus:ring-emerald-500/20 dark:ring-white/10 dark:hocus:ring-emerald-500/20">
                      <ThemeSwitch className="rounded-full" />
                    </div>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
