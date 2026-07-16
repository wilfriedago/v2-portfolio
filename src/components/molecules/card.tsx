import { cx } from '~/utils/cx'

import { Link } from '../atoms'
import { ChevronRightIcon } from '../atoms/icons'

type CardProps<C extends React.ElementType = 'div'> = React.ComponentPropsWithoutRef<C> & {
  as?: C
  className?: string
}

export function Card({ as: Component = 'div', className, children, ...props }: CardProps<React.ElementType>) {
  return (
    <Component className={cx(className, 'group relative flex flex-col items-start')} {...props}>
      {children}
    </Component>
  )
}

type CardLinkProps = React.ComponentProps<typeof Link>

export function CardLink({ children, ...props }: CardLinkProps) {
  return (
    <>
      <span className="absolute -inset-x-4 -inset-y-6 z-0 scale-95 bg-zinc-50 opacity-0 transition group-hocus:scale-100 group-hocus:opacity-100 sm:-inset-x-6 sm:rounded-2xl dark:bg-zinc-800/50" />
      <Link {...props}>
        <span className="absolute -inset-x-4 -inset-y-6 z-20 sm:-inset-x-6 sm:rounded-2xl" />
        <span className="relative z-10 font-semibold">
          {children}
        </span>
      </Link>
    </>
  )
}

type CardTitleProps<C extends React.ElementType = 'h2' | 'h3' | 'h4'> = React.ComponentProps<C> & {
  as?: C
  href?: string
  title?: string
}

export function CardTitle({ ref, as: Component = 'h3', href, title, children, style, ...props }: CardTitleProps) {
  return (
    <Component ref={ref} className="text-lg tracking-tight text-zinc-800 transition-none dark:text-zinc-100" {...props}>
      {href
        ? (
            <CardLink title={title} href={href} style={style}>
              {children}
            </CardLink>
          )
        : (
            children
          )}
    </Component>
  )
}

export function CardDescription({ ref, className, children }: React.DetailedHTMLProps<React.HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>) {
  return (
    <p ref={ref} className={cx('relative z-10 mt-2 text-sm text-zinc-600 dark:text-zinc-400', className)}>
      {children}
    </p>
  )
}

export function CardCta({ children }: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) {
  return (
    <div aria-hidden="true" className="relative z-10 mt-4 flex items-center text-sm font-medium text-emerald-700 dark:text-emerald-500">
      {children}
      <ChevronRightIcon className="ml-1 size-4 stroke-current" />
    </div>
  )
}

type CardEyebrowProps<C extends React.ElementType> = React.ComponentPropsWithoutRef<C> & {
  as?: C
  decorate?: boolean
  className?: string
}

export function CardEyebrow({ as: Component = 'div', decorate = false, className, children, ...props }: CardEyebrowProps<React.ElementType>) {
  return (
    <Component className={cx(className, 'relative z-10 order-first mb-3 flex items-center text-sm text-zinc-400 dark:text-zinc-500', decorate && 'pl-3.5')} {...props}>
      {decorate && (
        <span className="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
          <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
        </span>
      )}
      {children}
    </Component>
  )
}

export function CardHeader({ ref, className, ...props }: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) {
  return (
    <div
      ref={ref}
      className={cx('flex flex-col space-y-1.5 p-6', className)}
      {...props}
    />
  )
}

export function CardContent({ ref, className, ...props }: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) {
  return <div ref={ref} className={cx('p-6 pt-0', className)} {...props} />
}

export function CardFooter({ ref, className, ...props }: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) {
  return (
    <div
      ref={ref}
      className={cx('flex items-center p-6 pt-0', className)}
      {...props}
    />
  )
}
