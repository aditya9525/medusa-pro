/**
 * Utility function to normalize image URLs
 * Replaces localhost URLs with production API URL
 */
export const normalizeImageUrl = (url: string | null | undefined): string => {
  if (!url) return '';
  
  // If it's already a full URL with the production domain, return as is
  if (url.includes('api.verdureatelier.com')) {
    return url;
  }
  
  // Replace localhost URLs with production API URL
  if (url.includes('localhost:9000') || url.includes('localhost:1337')) {
    return url.replace(/https?:\/\/localhost:\d+/, 'https://api.verdureatelier.com');
  }
  
  // If it's a relative URL starting with /static, prepend the production API URL
  if (url.startsWith('/static/')) {
    return `https://api.verdureatelier.com${url}`;
  }
  
  // If it's a relative URL starting with /, prepend the production API URL
  if (url.startsWith('/') && !url.startsWith('//')) {
    return `https://api.verdureatelier.com${url}`;
  }
  
  // Return the URL as is if it's already a full URL
  return url;
};

/**
 * Normalize an array of image URLs
 */
export const normalizeImageUrls = (urls: (string | null | undefined)[]): string[] => {
  return urls.map(normalizeImageUrl).filter(Boolean);
};

/**
 * Normalize image object with url property
 */
export const normalizeImageObject = (image: { url?: string | null } | null | undefined): { url: string } | null => {
  if (!image?.url) return null;
  
  return {
    ...image,
    url: normalizeImageUrl(image.url)
  };
};

/**
 * Normalize an array of image objects
 */
export const normalizeImageObjects = (images: { url?: string | null }[] | null | undefined): { url: string }[] => {
  if (!images) return [];
  
  return images
    .map(normalizeImageObject)
    .filter((image): image is { url: string } => image !== null);
};
