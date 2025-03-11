'use client'

import { Fallback, Image, Root } from '@radix-ui/react-avatar'

import { cx } from '@/utils/cx'

export function Avatar({ ref, className, ...props }: React.ComponentProps<typeof Root>) {
  return (
    <Root
      ref={ref}
      className={cx('relative flex size-10 shrink-0 overflow-hidden rounded-full', className)}
      {...props}
    />
  )
}

export function AvatarImage({ ref, className, ...props }: React.ComponentProps<typeof Image>) {
  return (
    <Image
      ref={ref}
      className={cx('aspect-square size-full', className)}
      {...props}
    />
  )
}

export function AvatarFallback({ ref, className, ...props }: React.ComponentProps<typeof Fallback>) {
  return (
    <Fallback
      ref={ref}
      className={cx('flex size-full items-center justify-center rounded-full bg-zinc-200 text-zinc-600', className)}
      {...props}
    />
  )
}
