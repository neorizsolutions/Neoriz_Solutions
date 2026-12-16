import images from "../../data/portfolioImages.json";

export default function PortfolioImage({ src, alt, sizes = "100vw", enabled = true, ...props }) {
  const optimized = images[src];
  return <img {...props} {...(optimized || { src })} src={enabled ? optimized?.src || src : undefined} srcSet={enabled ? optimized?.srcSet : undefined} sizes={optimized ? sizes : undefined} alt={alt} decoding="async" />;
}
