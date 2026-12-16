import images from "../../data/portfolioImages.json";

export default function PortfolioImage({ src, alt, sizes = "100vw", ...props }) {
  const optimized = images[src];
  return <img {...props} {...(optimized || { src })} sizes={optimized ? sizes : undefined} alt={alt} decoding="async" />;
}
