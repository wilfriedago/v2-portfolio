'use client'

import { Fallback, Image, Root } from '@radix-ui/react-avatar'

import { cx } from '@/utils/cx'

export const Avatar = ({ ref, className, ...props }: React.ComponentProps<typeof Root>) => (
  <Root
    ref={ref}
    className={cx('relative flex size-10 shrink-0 overflow-hidden rounded-full', className)}
    {...props}
  />
)

export const AvatarImage = ({ ref, className, ...props }: React.ComponentProps<typeof Image>) => (
  <Image
    ref={ref}
    className={cx('aspect-square size-full', className)}
    {...props}
  />
)

export const AvatarFallback = ({ ref, className, ...props }: React.ComponentProps<typeof Fallback>) => (
  <Fallback
    ref={ref}
    className={cx('flex size-full items-center justify-center rounded-full bg-zinc-200 text-zinc-600', className)}
    {...props}
  />
)
