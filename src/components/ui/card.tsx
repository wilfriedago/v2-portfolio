import React from "react"

import { Link, type LinkProps } from "@/components/core"
import { ChevronRightIcon } from "@/components/icons"
import { cx } from "@/utils/cx"

export type CardProps<C extends React.ElementType = "div"> = React.ComponentPropsWithoutRef<C> & {
  as?: C
  className?: string
}

export const Card: React.FC<CardProps<React.ElementType>> = ({ as: Component = "div", className, children, ...props }) => {
  return (
    <Component className={cx(className, "group relative flex flex-col items-start")} {...props}>
      {children}
    </Component>
  )
}

export type CardLinkProps = LinkProps

export const CardLink: React.FC<CardLinkProps> = ({ children, ...props }) => {
  return (
    <>
      <div className="absolute -inset-x-4 -inset-y-6 z-0 scale-95 bg-zinc-50 opacity-0 transition group-hover:scale-100 group-hover:opacity-100 dark:bg-zinc-800/50 sm:-inset-x-6 sm:rounded-2xl" />
      <Link {...props}>
        <span className="absolute -inset-x-4 -inset-y-6 z-20 sm:-inset-x-6 sm:rounded-2xl" />
        <span className="relative z-10">{children}</span>
      </Link>
    </>
  )
}

export type CardTagProps = React.HTMLAttributes<HTMLSpanElement>

export const CardTag: React.FC<CardTagProps> = ({ className, children }) => {
  return (
    <span className={cx("relative z-10 rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-500", className)}>
      {children}
    </span>
  )
}

export type CardTitleProps<C extends React.ElementType = "h2"> = React.ComponentPropsWithoutRef<C> & {
  as?: C
  href?: string
  title?: string
}

export const CardTitle: React.FC<CardTitleProps<React.ElementType>> = ({ as: Component = "h2", href, title, children }) => {
  return (
    <Component className="text-base font-semibold tracking-tight text-zinc-800 transition-none dark:text-zinc-100">
      {href ? (
        <CardLink title={title} href={href}>
          {children}
        </CardLink>
      ) : (
        children
      )}
    </Component>
  )
}

export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>

export const CardDescription: React.FC<CardDescriptionProps> = ({ className, children }) => {
  return <p className={cx("relative z-10 mt-2 text-sm text-zinc-600 dark:text-zinc-400", className)}>{children}</p>
}

export type CardCtaProps = React.HTMLAttributes<HTMLDivElement>

export const CardCta: React.FC<CardCtaProps> = ({ children }) => {
  return (
    <div aria-hidden="true" className="relative z-10 mt-4 flex items-center text-sm font-medium text-emerald-500">
      {children}
      <ChevronRightIcon className="ml-1 size-4 stroke-current" />
    </div>
  )
}

export type CardEyebrowProps<C extends React.ElementType> = React.ComponentPropsWithoutRef<C> & {
  as?: C
  decorate?: boolean
  className?: string
}

export const CardEyebrow: React.FC<CardEyebrowProps<React.ElementType>> = ({ as, decorate = false, className, children, ...props }) => {
  const Component = as ?? "div"

  return (
    <Component
      className={cx(
        className,
        "relative z-10 order-first mb-3 flex items-center text-sm text-zinc-400 dark:text-zinc-500",
        decorate && "pl-3.5"
      )}
      {...props}>
      {decorate && (
        <span className="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
          <span className="h-4 w-0.5 rounded-full bg-zinc-200 dark:bg-zinc-500" />
        </span>
      )}
      {children}
    </Component>
  )
}
