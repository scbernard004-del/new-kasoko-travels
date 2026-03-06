
export interface ImageEnhancements {
  sharp?: number;
  con?: number;
  sat?: number;
  autoEnhance?: boolean;
}

export const getOptimizedUrl = (
  url: string | null | undefined, 
  format: 'webp' | 'jpg', 
  width?: number,
  enhancements?: ImageEnhancements
): string => {
  // Handle null, undefined, or empty strings immediately
  if (!url) return '';
  
  // Safety check for non-string inputs to prevent runtime errors
  if (typeof url !== 'string') return '';

  // Only optimize Unsplash URLs as they support the 'fm' and 'w' parameters
  if (!url.includes('images.unsplash.com')) return url;

  try {
    const urlObj = new URL(url);
    
    // Set the format parameter
    urlObj.searchParams.set('fm', format);
    
    // Remove 'auto' parameter to ensure 'fm' takes precedence and avoid conflicts
    urlObj.searchParams.delete('auto');
    
    // Set width if provided
    if (width) {
      urlObj.searchParams.set('w', width.toString());
      // Ensure fit is set to crop when resizing to maintain aspect ratio filling
      if (!urlObj.searchParams.has('fit')) {
        urlObj.searchParams.set('fit', 'crop');
      }
    }
    
    // Apply Enhancements
    if (enhancements) {
      if (enhancements.sharp) urlObj.searchParams.set('sharp', enhancements.sharp.toString());
      if (enhancements.con) urlObj.searchParams.set('con', enhancements.con.toString());
      if (enhancements.sat) urlObj.searchParams.set('sat', enhancements.sat.toString());
      if (enhancements.autoEnhance) urlObj.searchParams.append('auto', 'enhance');
    }

    // Ensure quality is set if not present
    if (!urlObj.searchParams.has('q')) {
      urlObj.searchParams.set('q', '85'); // Slightly higher quality for detailed views
    }

    return urlObj.toString();
  } catch (e) {
    console.warn(`Error optimizing URL: ${url}`, e);
    return url;
  }
};

export const generateSrcSet = (url: string | null | undefined, enhancements?: ImageEnhancements): string => {
  if (!url) return '';
  // Standard breakpoints for mobile, tablet, desktop, and large screens
  const widths = [320, 640, 1024, 1440, 1920];
  return widths.map(w => {
    const optimized = getOptimizedUrl(url, 'webp', w, enhancements);
    return `${optimized} ${w}w`;
  }).join(', ');
};
