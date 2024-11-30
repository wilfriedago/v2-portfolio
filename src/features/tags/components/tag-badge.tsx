import { CrossIcon } from '@/components/atoms/icons'
import { cx } from '@/utils/cx'

type TagBadgeProps = {
  selected?: boolean
  children: React.ReactNode
}

export const TagBadge = ({ children, selected, ...props }: TagBadgeProps) => (
  <span
    className={cx(
      'relative z-10 inline-flex items-center rounded-md px-2 py-1 text-xs font-medium text-emerald-500 transition-colors duration-200 hover:bg-emerald-500/20',
      selected ? 'gap-1 bg-emerald-500/20' : 'bg-emerald-500/10'
    )}
    {...props}
  >
    {children}
    {selected && <CrossIcon className="size-3 text-emerald-500" />}
  </span>
)
