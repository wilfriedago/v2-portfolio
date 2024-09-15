'use client'

import NextImage, { type ImageProps, type StaticImageData } from 'next/image'
import { useState } from 'react'

import { cx } from '@/utils/cx'

export function Image({ placeholder, priority, src, unoptimized, ...props }: ImageProps) {
  const [hasError, setHasError] = useState(false)

  const getPlaceholder = () => {
    if (typeof src !== 'string') {
      return (src as StaticImageData).blurDataURL ? 'blur' : placeholder
    }

    return placeholder
  }

  return (
    <NextImage
      src={src}
      decoding="async"
      placeholder={getPlaceholder()}
      onError={() => setHasError(true)}
      loading={priority ? undefined : 'lazy'}
      className={cx('object-cover object-center', props.className)}
      unoptimized={hasError || unoptimized}
      {...props}
    />
  )
}
