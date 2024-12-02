import { forwardRef } from 'react'

import { CrossIcon } from '@/components/atoms/icons'
import { cx } from '@/utils/cx'

type TagBadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  selected?: boolean
}

export const TagBadge = forwardRef<HTMLSpanElement, TagBadgeProps>(({ selected, className, children, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cx(
        'inline-flex items-center rounded-md px-2 py-1 text-xs font-medium text-emerald-500 transition-colors duration-200 hover:bg-emerald-500/20',
        selected ? 'gap-1 bg-emerald-500/20' : 'bg-emerald-500/10'
      )}
      {...props}
    >
      {children}
      {selected && <CrossIcon className="size-3 text-emerald-500" />}
    </span>
  )
})

TagBadge.displayName = 'TagBadge'
