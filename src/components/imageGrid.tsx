import ImageCard from "./imageCard"

type PexelsPhoto = {
  id: number
  width: number
  height: number
  url: string
  photographer: string
  photographer_url: string
  src: Record<string, string>
  alt?: string
}

type ImageGridProps = {
  images: PexelsPhoto[]
  loading: boolean
}

const ImageGrid = ({ images, loading }: ImageGridProps) => {
  if (loading && images.length === 0) {
    return <p>Loading Images</p>
  }

  if (!images.length && !loading) {
    return <p>No images found , Try a different search term</p>
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8`}>
      {images.map((image) => (
        <ImageCard key={image.id} image={image} />
      ))}
    </div>
  )
}

export default ImageGrid