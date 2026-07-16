'use client'

import { usePathname } from 'next/navigation'

import { METADATA, PAGES } from '~/constants'
import { cx } from '~/utils/cx'

import { Image, Link } from '../atoms'

type LogoProps = React.AnchorHTMLAttributes<HTMLAnchorElement>

export function Logo({ className, ...props }: LogoProps) {
  const pathname = usePathname()

  return (
    <Link
      href={PAGES.HOME}
      aria-label="Home"
      title="Navigate to the Home page"
      aria-current={pathname === PAGES.HOME ? 'page' : undefined}
      className={cx('rounded-full', className)}
      {...props}
    >
      <Image
        src="/images/portrait.png"
        alt={METADATA.author.handle}
        width={38}
        height={38}
        className="rounded-full"
        preload
      />
    </Link>
  )
}
