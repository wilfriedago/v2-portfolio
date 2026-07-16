import { CrossIcon } from '~/components/atoms/icons'
import { cx } from '~/utils/cx'

type TagProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> & {
  selected?: boolean
}

export function Tag({ selected = false, className, children, ...props }: TagProps) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-md p-2 text-xs font-semibold transition-colors duration-200 select-none',
        'bg-primary-100 text-primary-800',
        'hocus:bg-primary-200',
        selected && 'gap-1 bg-primary-700 text-white hocus:bg-primary-700',
        className
      )}
      {...props}
    >
      {children}
      {selected && <CrossIcon className="size-3 text-white/80" />}
    </span>
  )
}
