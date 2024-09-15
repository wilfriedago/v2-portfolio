import { CrossIcon } from '@/components/icons'
import { cx } from '@/utils/cx'

type TagBadgeProps = {
  selected?: boolean
  children: React.ReactNode
}

export const TagBadge: React.FC<TagBadgeProps> = ({ children, selected }) => (
  <span
    className={cx(
      'relative z-10 rounded-md text-xs font-medium text-emerald-500 hover:bg-emerald-500/20 transition-colors duration-200 px-2 py-1 inline-flex items-center',
      selected ? 'bg-emerald-500/20 gap-1' : 'bg-emerald-500/10'
    )}
  >
    {children}
    {selected && <CrossIcon className="size-3 text-emerald-500" />}
  </span>
)
