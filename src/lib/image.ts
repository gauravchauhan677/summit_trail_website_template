export type ImageCategory = "hero" | "treks" | "gallery" | "thumbnails" | "general";
export type ImageWidth = 640 | 960 | 1280 | 1600 | 1920;
export type ImageFormat = "webp" | "avif";

export interface ImageSrcSetOptions {
  category: ImageCategory;
  name: string;
  widths?: ImageWidth[];
  format?: ImageFormat;
}

// Curated high-resolution real mountain photos downloaded directly from Unsplash
const UNSPLASH_MOUNTAIN_IMAGES: Record<string, string> = {
  "himalayan-summit":
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&auto=format&fit=crop&q=80",
  "gaumukh-tapovan":
    "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1280&auto=format&fit=crop&q=80",
  kedartal:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1280&auto=format&fit=crop&q=80",
  "dayara-bugyal":
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1280&auto=format&fit=crop&q=80",
  "nandanvan-vasukital":
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1280&auto=format&fit=crop&q=80",
  "audens-col":
    "https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?w=1280&auto=format&fit=crop&q=80",
  kyarkoti:
    "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1280&auto=format&fit=crop&q=80",
  "gangotri-sanctuary":
    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1280&auto=format&fit=crop&q=80",
};

/**
 * Returns optimized public path or Unsplash photo URL for a given image.
 */
export function getOptimizedImagePath(
  category: ImageCategory,
  name: string,
  width: ImageWidth = 1280,
  format: ImageFormat = "webp"
): string {
  const cleanName = name.replace(/\.[^/.]+$/, "");
  if (UNSPLASH_MOUNTAIN_IMAGES[cleanName]) {
    return UNSPLASH_MOUNTAIN_IMAGES[cleanName];
  }
  return `/images/${category}/${cleanName}-${width}.${format}`;
}

/**
 * Returns path for compressed 320px thumbnail asset.
 */
export function getThumbnailPath(
  category: string,
  name: string,
  format: ImageFormat = "webp"
): string {
  const cleanName = name.replace(/\.[^/.]+$/, "");
  if (UNSPLASH_MOUNTAIN_IMAGES[cleanName]) {
    return UNSPLASH_MOUNTAIN_IMAGES[cleanName];
  }
  return `/images/thumbnails/${category}-${cleanName}-thumb.${format}`;
}

/**
 * Generates responsive srcset attribute string for standard HTML or custom picture sources.
 */
export function getImageSrcSet({
  category,
  name,
  widths = [640, 960, 1280, 1600, 1920],
  format = "webp",
}: ImageSrcSetOptions): string {
  const cleanName = name.replace(/\.[^/.]+$/, "");
  if (UNSPLASH_MOUNTAIN_IMAGES[cleanName]) {
    return UNSPLASH_MOUNTAIN_IMAGES[cleanName];
  }
  return widths
    .map((w) => `/images/${category}/${cleanName}-${w}.${format} ${w}w`)
    .join(", ");
}

/**
 * Returns optimized Next/Image props for preloading LCP Hero images.
 */
export function getHeroPreloadProps(
  category: ImageCategory = "hero",
  name: string = "himalayan-summit"
) {
  const defaultPath = getOptimizedImagePath(category, name, 1920, "webp");
  return {
    src: defaultPath,
    priority: true,
    fetchPriority: "high" as const,
    loading: "eager" as const,
    sizes: "(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1920px",
  };
}

/**
 * Generates accessible alt text from filename.
 */
export function generateAltText(name: string, category?: string): string {
  const cleanName = name
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

  if (category) {
    const cleanCategory = category.replace(/[-_]/g, " ");
    return `${cleanName} - ${cleanCategory.charAt(0).toUpperCase() + cleanCategory.slice(1)} Himalayan Region`;
  }

  return `${cleanName} - High Altitude Himalayan Trek`;
}

/**
 * Blur SVG Data URL placeholder for immediate layout rendering.
 */
export const HIMALAYAN_BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 5'%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' fill='%230B1F33'/%3E%3Crect width='100%25' height='100%25' fill='%231E5F74' filter='url(%23b)' opacity='0.5'/%3E%3C/svg%3E";
