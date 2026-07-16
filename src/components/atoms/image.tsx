'use client'

import NextImage, { type ImageProps, type StaticImageData } from 'next/image'

import { useState } from 'react'

import { cx } from '~/utils/cx'

export function Image({ placeholder, preload, src, unoptimized, ...props }: ImageProps) {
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
      preload={preload}
      loading={preload ? undefined : 'lazy'}
      className={cx('object-cover object-center', props.className)}
      unoptimized={hasError || unoptimized}
      {...props}
    />
  )
}
