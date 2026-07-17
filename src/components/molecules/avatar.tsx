'use client'

import { Avatar as AvatarPrimitive } from 'radix-ui'

import { cx } from '~/utils/cx'

export function Avatar({ ref, className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root ref={ref} className={cx('relative flex size-10 shrink-0 overflow-hidden rounded-full', className)} {...props} />
  )
}

export function AvatarImage({ ref, className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image ref={ref} className={cx('aspect-square size-full', className)} {...props} />
  )
}

export function AvatarFallback({ ref, className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback ref={ref} className={cx('flex size-full items-center justify-center rounded-full bg-zinc-200 text-zinc-600', className)} {...props} />
  )
}
