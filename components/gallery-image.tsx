type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
};

function srcSet(photo: GalleryPhoto, format: "avif" | "webp") {
  return photo.widths.map(width => `/galeria/${photo.src}-${width}.${format} ${width}w`).join(", ");
}

export function GalleryImage({
  photo,
  sizes,
  loading = "lazy",
  fetchPriority,
}: {
  photo: GalleryPhoto;
  sizes: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
}) {
  const webp = srcSet(photo, "webp");
  const fallbackWidth = photo.widths[photo.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(photo, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={webp} sizes={sizes} />
      <img
        src={`/galeria/${photo.src}-${fallbackWidth}.webp`}
        srcSet={webp}
        sizes={sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
      />
    </picture>
  );
}
