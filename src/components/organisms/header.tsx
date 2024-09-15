'use client'

import { usePathname } from 'next/navigation'

import { Link } from '@/components/atoms'
import { Logo, ThemeSwitch } from '@/components/molecules'
import { HEADER_LINKS } from '@/shared/constants'
import { cx } from '@/utils/cx'

type HeaderProps = React.HTMLAttributes<HTMLDivElement>

export function Header({ className, ...props }: HeaderProps) {
  const pathname = usePathname()

  return (
    <header id="header" className={cx('pointer-events-none relative z-50 flex flex-none flex-col', className)} {...props}>
      <div className="top-0 z-10 h-16 pt-6">
        <div className="top-6 w-full sm:px-8">
          <div className="mx-auto w-full max-w-7xl lg:px-8">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl lg:max-w-5xl">
                <div className="relative flex gap-4">
                  <div className="flex flex-1">
                    <div className="pointer-events-auto flex size-10 items-center justify-center rounded-full p-0.5 transition-all duration-300 hocus:ring-emerald-500/20 dark:ring-2 dark:ring-white/10 dark:hocus:ring-emerald-500/20">
                      <Logo />
                    </div>
                  </div>

                  <nav id="menu" className="pointer-events-auto hidden flex-1 justify-end md:flex md:justify-center">
                    <ul className="flex rounded-full bg-white/20 px-3 text-sm font-medium text-zinc-800 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5  backdrop-blur-sm dark:bg-zinc-800/40 dark:text-zinc-200 dark:ring-white/10 dark:backdrop-blur lg:left-72 xl:left-80">
                      {HEADER_LINKS.map((link) => (
                        <li key={link.href}>
                          <Link
                            title={`Navigate to ${link.title} page`}
                            href={link.href}
                            className={cx(
                              'relative block px-3 py-2',
                              pathname === link.href
                                ? 'text-emerald-500 dark:text-emerald-400'
                                : 'hocus:text-emerald-500 dark:hocus:text-emerald-400'
                            )}
                          >
                            {link.title}
                            {pathname === link.href && (
                              <span className="absolute inset-x-1 -bottom-px h-px bg-gradient-to-r from-emerald-500/0 via-emerald-500/40 to-emerald-500/0 dark:from-emerald-400/0 dark:via-emerald-400/40 dark:to-emerald-400/0" />
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="flex justify-end md:flex-1">
                    <div className="pointer-events-auto flex size-10 items-center justify-center rounded-full p-0.5 transition-all duration-300 hocus:ring-emerald-500/20 dark:ring-2 dark:ring-white/10 dark:hocus:ring-emerald-500/20">
                      <ThemeSwitch />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
