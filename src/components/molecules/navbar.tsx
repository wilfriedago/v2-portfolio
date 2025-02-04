'use client'

import { usePathname } from 'next/navigation'

import { motion } from 'motion/react'

import { cx } from '@/utils/cx'

import { Link } from '../atoms'

type NavbarProps = React.HTMLAttributes<HTMLUListElement> & {
  items: {
    name: string
    href: string
    title: string
  }[]
}

export const Navbar = ({ items, ...props }: NavbarProps) => {
  const pathname = usePathname()

  return (
    <ul
      className="flex rounded-full bg-white/20 px-3 text-sm font-medium text-zinc-800 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5 backdrop-blur-sm dark:bg-zinc-800/40 dark:text-zinc-200 dark:ring-white/10 dark:backdrop-blur lg:left-72 xl:left-80"
      {...props}
    >
      {items.map((link) => {
        const isActive = pathname?.startsWith(link.href)

        return (
          <li key={link.href}>
            <Link
              href={link.href}
              title={link.title}
              className={cx(
                'relative block px-3 py-2 ',
                isActive ? 'text-emerald-600 dark:text-emerald-400' : 'hover:text-emerald-600 dark:hover:text-emerald-400'
              )}
            >
              {link.name}
              {isActive && (
                <motion.div className="absolute left-2">
                  <svg width="37" height="8" viewBox="0 0 37 8" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400">
                    <motion.path
                      d="M1 5.39971C7.48565 -1.08593 6.44837 -0.12827 8.33643 6.47992C8.34809 6.52075 11.6019 2.72875 12.3422 2.33912C13.8991 1.5197 16.6594 2.96924 18.3734 2.96924C21.665 2.96924 23.1972 1.69759 26.745 2.78921C29.7551 3.71539 32.6954 3.7794 35.8368 3.7794"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      transition={{ duration: 1 }}
                      animate={{ strokeDashoffset: 0 }}
                      initial={{ strokeDasharray: 84.205_917_358_398_44, strokeDashoffset: 84.205_917_358_398_44 }}
                    />
                  </svg>
                </motion.div>
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
