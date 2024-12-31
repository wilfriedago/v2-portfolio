import { cx } from '@/utils/cx'

import { Link } from '../atoms'

type BackLinkProps = React.ComponentProps<typeof Link>

export const BackLink = ({ className, href, title, ...props }: BackLinkProps) => {
  return (
    <Link href={href} className={cx('group/link flex w-fit gap-x-4', className)} {...props}>
      <span className="flex items-center gap-x-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          viewBox="0 0 24 24"
          className="size-6"
          aria-hidden="true"
          role="img"
        >
          <path fill="currentColor" d="m10 18l-6-6l6-6l1.4 1.45L7.85 11H20v2H7.85l3.55 3.55z"></path>
        </svg>
        <span className="text-sm transition-transform duration-200 ease-in-out group-hocus/link:translate-x-1">
          {title}
        </span>
      </span>
    </Link>
  )
}
