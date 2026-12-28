import type { VideoHTMLAttributes } from 'react'
import Image, { type ImageProps } from 'next/image'

// DESIGN.md 4.5. Sin borde, sombra ni overlay.
type ImageFrameProps = {
  /** `photo`: fotografía sin texto, recortada a `ratio`. `graphic`: imagen con texto dentro, completa y sin recorte. */
  kind?: 'photo' | 'graphic'
  /** Clase de proporción para `photo`. Ejemplo: "aspect-[4/3] md:aspect-[21/9]". */
  ratio?: string
  /** Medidas reales del archivo: el marco nunca se muestra más ancho que `width`. */
  width: number
  height: number
  /** Clases de radio para `graphic`, si 24 px tocan el texto de la imagen. */
  radius?: string
  /** Clases del marco. */
  className?: string
} & Omit<ImageProps, 'width' | 'height' | 'fill' | 'className' | 'style'>

type VideoFrameProps = {
  kind: 'video'
  src: string
  className?: string
} & Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src' | 'className' | 'controls'>

export type PhotoFrameProps = ImageFrameProps | VideoFrameProps

const PhotoFrame = (props: PhotoFrameProps) => {
  if (props.kind === 'video') {
    const { kind: _kind, className = '', ...rest } = props
    return (
      <div className={`aspect-video overflow-hidden rounded-3xl ${className}`}>
        <video {...rest} controls className="size-full" />
      </div>
    )
  }

  const { kind = 'photo', ratio = 'aspect-video', width, height, radius = 'rounded-3xl', alt, className = '', ...rest } = props as ImageFrameProps
  const isPhoto = kind === 'photo'
  return (
    <div
      className={`w-full overflow-hidden ${isPhoto ? `rounded-3xl md:rounded-4xl ${ratio}` : radius} ${className}`}
      style={{ maxWidth: width }}
    >
      <Image
        sizes={`(min-width: ${width}px) ${width}px, 100vw`}
        {...rest}
        alt={alt}
        width={width}
        height={height}
        className={isPhoto ? 'size-full object-cover' : 'h-auto w-full'}
      />
    </div>
  )
}

export default PhotoFrame
