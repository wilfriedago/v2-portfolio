import { tv, type VariantProps } from "tailwind-variants"

import { Link } from "@/components/core"
import { tw, type TWComponentProps } from "@/utils/cx"

const buttonVariants = tv({
  base: "inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 text-sm outline-offset-2 transition active:transition-none disabled:cursor-not-allowed disabled:opacity-50",
  variants: {
    variant: {
      primary:
        "bg-zinc-800 font-semibold text-zinc-100 active:bg-zinc-800 active:text-zinc-100/70 hocus:bg-zinc-700 dark:bg-zinc-700 dark:active:bg-zinc-700 dark:active:text-zinc-100/70 dark:hocus:bg-zinc-600",
      secondary:
        "bg-zinc-50 font-medium text-zinc-900 active:bg-zinc-100 active:text-zinc-900/60 hocus:bg-zinc-100 dark:bg-zinc-800/50 dark:text-zinc-300 dark:active:bg-zinc-800/50 dark:active:text-zinc-50/70 dark:hocus:bg-zinc-800 dark:hocus:text-zinc-50",
      destructive: "pressed:bg-red-900 bg-red-700 text-white hocus:bg-red-800",
      vanilla: "rounded-none bg-transparent text-zinc-800 hocus:text-zinc-700 dark:text-zinc-100 dark:hocus:text-zinc-100"
    }
  },
  defaultVariants: {
    variant: "primary"
  }
})

export interface ButtonProps extends TWComponentProps<"button">, VariantProps<typeof buttonVariants> {}

export const Button = tw.button<ButtonProps>(({ variant }) => buttonVariants({ variant }))

export interface ButtonLinkProps extends TWComponentProps<typeof Link>, VariantProps<typeof buttonVariants> {}

export const ButtonLink = tw(Link)<ButtonLinkProps>(({ variant }) => buttonVariants({ variant }))
