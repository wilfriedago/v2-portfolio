import { CrossIcon } from '@/components/atoms/icons'
import { cx } from '@/utils/cx'

type TagBadgeProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> & {
  selected?: boolean
}

export const TagBadge = ({ selected, className, children, ...props }: TagBadgeProps) => {
  return (
    <span
      className={cx(
        'inline-flex select-none items-center rounded-md px-2 py-1 text-xs font-medium text-emerald-700 transition-colors duration-200 hover:bg-emerald-500/20 dark:text-emerald-500',
        selected ? 'gap-1 bg-emerald-500/30 dark:bg-emerald-500/20' : 'bg-emerald-500/20 dark:bg-emerald-500/10',
        className
      )}
      {...props}
    >
      {children}
      {selected && <CrossIcon className="size-3 text-emerald-500" />}
    </span>
  )
}
