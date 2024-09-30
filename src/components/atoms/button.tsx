import { tv, type VariantProps } from 'tailwind-variants'

import { Link } from './link'

const buttonVariants = tv({
  base: 'inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm outline-offset-2 transition active:transition-none disabled:cursor-not-allowed disabled:opacity-50',
  defaultVariants: {
    variant: 'primary',
    size: 'md'
  },
  variants: {
    variant: {
      destructive: 'pressed:bg-red-900 bg-red-700 text-white  hocus:bg-red-800',
      ghost: 'rounded-none bg-transparent text-zinc-800 hocus:text-zinc-700 dark:text-zinc-100 dark:hocus:text-zinc-100',
      primary:
        'bg-zinc-800 font-semibold text-zinc-100 active:bg-zinc-800 active:text-zinc-100/70 hocus:bg-zinc-700 dark:bg-zinc-700 dark:active:bg-zinc-700 dark:active:text-zinc-100/70 dark:hocus:bg-zinc-600',
      secondary:
        'bg-zinc-50 font-medium text-zinc-900 active:bg-zinc-100 active:text-zinc-900/60 hocus:bg-zinc-100 dark:bg-zinc-800/50 dark:text-zinc-300 dark:active:bg-zinc-800/50 dark:active:text-zinc-50/70 dark:hocus:bg-zinc-800 dark:hocus:text-zinc-50'
    },
    size: {
      sm: 'px-2.5 py-1.5 text-xs',
      md: 'px-3 py-2 text-sm',
      lg: 'px-4 py-3 text-base'
    }
  }
})

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants> & {
  href?: string
}

export function Button({ children, href, ...props }: ButtonProps) {
  if (href) {
    return (
      <Link href={href} className={buttonVariants(props)}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={buttonVariants(props)}>
      {children}
    </button>
  )
}
