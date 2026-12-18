import { useState, type ImgHTMLAttributes } from 'react'
import { asset } from '../../lib/asset'

/** Lazy image with a soft fade-in; `src` is a public-folder path. */
export function Img({ src = '', className = '', alt = '', loading = 'lazy', ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      src={asset(src)}
      alt={alt}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      {...rest}
    />
  )
}
