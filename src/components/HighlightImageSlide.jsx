export default function HighlightImageSlide({ src, alt = "" }) {
  return (
    <div className="highlight-image-slide">
      <img src={src} alt={alt} draggable={false} />
    </div>
  );
}
