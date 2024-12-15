'use client'

import { useState } from 'react'

import NextImage, { type ImageProps, type StaticImageData } from 'next/image'

import { cx } from '@/utils/cx'

export const Image = ({ placeholder, priority, src, unoptimized, ...props }: ImageProps) => {
  const [hasError, setHasError] = useState(false)

  const getPlaceholder = () => {
    if (typeof src !== 'string') {
      return (src as StaticImageData)?.blurDataURL ? 'blur' : placeholder
    }

    return placeholder
  }

  const handleOnError = () => {
    setHasError(true)
  }

  return (
    <NextImage
      src={src}
      decoding="async"
      placeholder={getPlaceholder()}
      onError={handleOnError}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      className={cx('object-cover object-center', props.className)}
      unoptimized={hasError || unoptimized}
      {...props}
    />
  )
}
