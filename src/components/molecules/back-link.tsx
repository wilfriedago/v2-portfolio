import { cx } from '~/utils/cx'

import { Link } from '../atoms'
import { ArrowLongLeftIcon } from '../atoms/icons'

type BackLinkProps = React.ComponentProps<typeof Link>

export function BackLink({ className, href, title, ...props }: BackLinkProps) {
  return (
    <Link href={href} className={cx('group/link flex w-fit gap-x-4', className)} {...props}>
      <span className="flex items-center gap-x-2">
        <ArrowLongLeftIcon className="size-4 fill-zinc-500 transition-transform duration-200 ease-in-out group-hocus:fill-zinc-900 group-hocus/link:-translate-x-1 dark:group-hocus:fill-zinc-300" />
        <span className="text-sm">
          {title}
        </span>
      </span>
    </Link>
  )
}
