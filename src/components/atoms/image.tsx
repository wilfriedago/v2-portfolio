"use client"

import NextImage, { type ImageProps, type StaticImageData } from "next/image"
import { useState } from "react"

import { cx } from "@/utils/cx"

export const Image = (props: Readonly<ImageProps>) => {
  const [errored, setErrored] = useState(false)

  const getPlaceholder = () => {
    if (typeof props.src !== "string") {
      return (props.src as StaticImageData).blurDataURL ? "blur" : props.placeholder
    }

    return props.placeholder
  }

  return (
    <NextImage
      {...props}
      decoding="async"
      placeholder={getPlaceholder()}
      className={cx("object-cover object-center", props.className)}
      loading={!props.priority ? "lazy" : undefined}
      onError={() => setErrored(true)}
      unoptimized={errored || props.unoptimized}
    />
  )
}
