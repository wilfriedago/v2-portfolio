'use client'

import { usePathname } from 'next/navigation'

import { Link } from '@/components/atoms'
import { cx } from '@/utils/cx'

type NavbarProps = {
  items: {
    name: string
    href: string
    title: string
  }[]
}

export function Navbar({ items }: NavbarProps) {
  const pathname = usePathname()

  return (
    <ul
      role="menu"
      className="flex rounded-full bg-white/20 px-3 text-sm font-medium text-zinc-800 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5  backdrop-blur-sm dark:bg-zinc-800/40 dark:text-zinc-200 dark:ring-white/10 dark:backdrop-blur lg:left-72 xl:left-80"
    >
      {items.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            title={link.title}
            className={cx(
              'relative block px-3 py-2',
              pathname === link.href ? 'text-emerald-500 dark:text-emerald-400' : 'hocus:text-emerald-500 dark:hocus:text-emerald-400'
            )}
          >
            {link.name}
            {pathname === link.href && (
              <span className="absolute inset-x-1 -bottom-px h-px bg-gradient-to-r from-emerald-500/0 via-emerald-500/40 to-emerald-500/0 dark:from-emerald-400/0 dark:via-emerald-400/40 dark:to-emerald-400/0" />
            )}
          </Link>
        </li>
      ))}
    </ul>
  )
}
