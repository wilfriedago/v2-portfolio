'use client'

import { usePathname } from 'next/navigation'

import { Image, Link } from '@/components/atoms'
import { PAGES, SITE_METADATA } from '@/constants'
import { cx } from '@/utils/cx'

type LogoProps = React.AnchorHTMLAttributes<HTMLAnchorElement>

export function Logo({ className, ...props }: LogoProps) {
  const pathname = usePathname()

  return (
    <Link
      href={PAGES.HOME}
      title="Navigate to the Home page"
      aria-label="Home"
      aria-current={pathname === PAGES.HOME ? 'page' : undefined}
      className={cx('', className)}
      {...props}
    >
      <Image src="/images/portrait.png" alt={SITE_METADATA.author.handle} width={38} height={38} priority />
    </Link>
  )
}
