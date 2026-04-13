type ImageCardProps = {
  image: {
    id: number
    src: Record<string, string>
    alt?: string
    photographer: string
  }
}

function ImageCard({ image }: ImageCardProps) {

  const src = image.src.medium ?? image.src.small ?? image.src.tiny ?? image.src.large ?? image.src.original ?? ""
  /*The ?? operator returns its right-hand side operand when its left-hand side operand is null or undefined. Otherwise, it returns its left-hand side operand.*/
  /* The code evaluates the image.src properties from left to right. It will stop at the first property that is neither null nor undefined */

  /*.image.src.medium: The primary choice (Medium size).*/
  /*image.src.small: If medium is missing, try Small.*/
  /*image.src.tiny: If small is also missing, try Tiny.*/
  /*image.src.large: If tiny is also missing, try Large.*/
  /*image.src.original: If all specific sizes are missing, use the Original file.*/

  return (
    <div className="overflow-hidden rounded-lg shadow-md">
      <img src={src} alt={image.alt ?? `Photo by ${image.photographer}`} loading="lazy" className="w-full h-auto object-cover" />
    </div>
  )
}

export default ImageCard