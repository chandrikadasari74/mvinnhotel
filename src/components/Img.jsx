// Lazy-loaded WebP image with a small and a large version.
export default function Img({ id, alt = "", sizes = "(max-width:700px) 100vw, 50vw", eager = false, className = "", ...rest }) {
  return (
    <img
      className={className}
      src={`/images/${id}-sm.webp`}
      srcSet={`/images/${id}-sm.webp 720w, /images/${id}.webp 1500w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...rest}
    />
  );
}
