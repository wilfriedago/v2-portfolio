import { cx } from '@/utils/cx'

type BannerProps = React.HTMLAttributes<HTMLDivElement> & {}

export const Banner = ({ className, ...props }: BannerProps) => {
  return <div className={cx('w-full bg-zinc-950/80 py-1 text-center font-mono text-xs', className)} {...props} />
}
