'use client'

import Image, { ImageProps } from 'next/image'
import { useEffect, useState } from 'react'

interface ImageFallbackProps extends Omit<ImageProps, 'src'> {
    src: string;
    fallback?: string
}

const ImageFallback = ({
  fallback = '/user-avatar.webp',
  alt,
  src,
  ...props
}: ImageFallbackProps) => {
  const [error, setError] = useState(false)

  useEffect(() => {
    setError(false)
  }, [src])


  const normalize = (value: unknown): string | undefined =>
    typeof value === 'string' && value.trim() ? value : undefined

  const safeSrc = error ? fallback : normalize(src) ?? fallback

  if (!safeSrc) return null

  return (
    <Image
      alt={alt}
      onError={() => setError(true)}
      src={safeSrc}
      {...props}
    />
  )
}

export default ImageFallback
