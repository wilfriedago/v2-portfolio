import { forwardRef } from 'react'

import { Link } from '@/components/atoms'
import { ChevronRightIcon } from '@/components/atoms/icons'
import { cx } from '@/utils/cx'

type CardProps<C extends React.ElementType = 'div'> = React.ComponentPropsWithoutRef<C> & {
  as?: C
  className?: string
}

export const Card = ({ as: Component = 'div', className, children, ...props }: Readonly<CardProps<React.ElementType>>) => {
  return (
    <Component className={cx(className, 'group relative flex flex-col items-start')} {...props}>
      {children}
    </Component>
  )
}

type CardLinkProps = React.ComponentPropsWithoutRef<typeof Link>

export const CardLink = ({ children, style, ...props }: Readonly<CardLinkProps>) => {
  return (
    <>
      <span className="absolute -inset-x-4 -inset-y-6 z-0 scale-95 bg-zinc-50 opacity-0 transition group-hocus:scale-100 group-hocus:opacity-100 dark:bg-zinc-800/50 sm:-inset-x-6 sm:rounded-2xl" />
      <Link {...props}>
        <span className="absolute -inset-x-4 -inset-y-6 z-20 sm:-inset-x-6 sm:rounded-2xl" />
        <span className="relative z-10">{children}</span>
      </Link>
    </>
  )
}

type CardTitleProps<C extends React.ElementType = 'h2'> = React.ComponentPropsWithoutRef<C> & {
  as?: C
  href?: string
  title?: string
}

export const CardTitle = forwardRef<HTMLElement, CardTitleProps<React.ElementType>>(
  ({ as: Component = 'h3', href, title, children, style, ...props }, ref) => {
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
)
CardTitle.displayName = 'CardTitle'

type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>

export const CardDescription = ({ className, children }: Readonly<CardDescriptionProps>) => {
  return <p className={cx('relative z-10 mt-2 text-sm text-zinc-600 dark:text-zinc-400', className)}>{children}</p>
}

type CardCtaProps = React.HTMLAttributes<HTMLDivElement>

export const CardCta = ({ children }: Readonly<CardCtaProps>) => {
  return (
    <div aria-hidden="true" className="relative z-10 mt-4 flex items-center text-sm font-medium text-emerald-500">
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

export const CardEyebrow = ({ as: Component = 'div', decorate = false, className, children, ...props }: Readonly<CardEyebrowProps<React.ElementType>>) => {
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

export const CardHeader = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cx('flex flex-col space-y-1.5 p-6', className)}
    {...props}
  />
))
CardHeader.displayName = 'CardHeader'

export const CardContent = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} className={cx('p-6 pt-0', className)} {...props} />
))
CardContent.displayName = 'CardContent'

export const CardFooter = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cx('flex items-center p-6 pt-0', className)}
    {...props}
  />
))
CardFooter.displayName = 'CardFooter'
