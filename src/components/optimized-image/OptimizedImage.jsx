import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import "./OptimizedImageStyles.css";


/**
 * OptimizedImage Component
 * Handles:
 * - Responsive srcSet for multiple sizes
 * - AVIF > WebP > JPG fallback
 * - Lazy loading (for non-critical images)
 * - Blur-up effect
 */

const OptimizedImage = ({
  baseName, // e.g., "araych" (without size or extension)
  alt,
  width,
  height,
  className = "",
  critical = false
}) => {
  // Available sizes in your folder
  const sizesArray = [640, 768, 1024, 1280, 1536];

  // Generate srcSets for AVIF and WebP
  const avifSrcSet = sizesArray
    .map(size => `${baseName}-${size}.avif ${size}w`)
    .join(", ");
  const webpSrcSet = sizesArray
    .map(size => `${baseName}-${size}.webp ${size}w`)
    .join(", ");
  const jpgSrcSet = sizesArray
    .map(size => `${baseName}-${size}.jpg ${size}w`)
    .join(", ");

  // Fallback image (largest JPG)
  const fallbackSrc = `${baseName}-1536.jpg`;

  // Responsive sizes
  const sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px";

  if (critical) {
    return (
      <picture>
        <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        <img
          src={fallbackSrc}
          srcSet={jpgSrcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          className={className}
          loading="eager"
          fetchPriority="high"
          style={{ objectFit: "cover" }}
        />
      </picture>
    );
  }

  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      {/* <LazyLoadImage
        src={fallbackSrc}
        srcSet={jpgSrcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        className={className}
        effect="blur"
        style={{ objectFit: "cover" }}
      /> */}
      <img
        src={fallbackSrc}
        srcSet={jpgSrcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        className={`optimized-image ${className}`}
        loading="lazy"
      />
    </picture>
  );
};

export default OptimizedImage;
