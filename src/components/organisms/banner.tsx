import { cx } from '@/utils/cx'

type BannerProps = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>

export const Banner = ({ ref, className, ...props }: BannerProps) => {
  return <div ref={ref} className={cx('w-full bg-zinc-950/80 py-1 text-center font-mono text-xs', className)} {...props} />
}
