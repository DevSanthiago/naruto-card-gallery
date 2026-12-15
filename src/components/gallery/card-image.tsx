import type { Picture } from 'vite-imagetools'

interface CardImageProps {
  readonly picture: Picture
  readonly alt: string
  readonly focus: string
  readonly isPriority: boolean
}

const imageSizes = '(min-width: 768px) 70vw, 100vw'

export const CardImage = ({ picture, alt, focus, isPriority }: CardImageProps) => (
  <picture>
    {Object.entries(picture.sources).map(([format, srcSet]) => (
      <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={imageSizes} />
    ))}
    <img
      src={picture.img.src}
      width={picture.img.w}
      height={picture.img.h}
      alt={alt}
      sizes={imageSizes}
      loading={isPriority ? 'eager' : 'lazy'}
      fetchPriority={isPriority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      style={{ objectPosition: focus }}
      className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-out-expo select-none group-data-[state=expanded]/card:scale-105 motion-reduce:transition-none"
    />
  </picture>
)
