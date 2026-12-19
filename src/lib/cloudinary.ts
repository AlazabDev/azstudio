const CLOUDINARY_UPLOAD_MARKER = "/image/upload/";

export const isCloudinaryImage = (url: string) =>
  url.includes(CLOUDINARY_UPLOAD_MARKER);

/**
 * Request only the pixels the layout needs. Cloudinary handles format selection,
 * resizing and cropping at the CDN instead of sending the original upload.
 */
export function cloudinaryImage(
  url: string,
  width: number,
  height?: number,
): string {
  if (!isCloudinaryImage(url)) return url;

  const transformations = [
    "f_auto",
    "q_auto",
    `w_${Math.round(width)}`,
    height ? `h_${Math.round(height)}` : "c_limit",
    height ? "c_fill" : undefined,
    height ? "g_auto" : undefined,
  ].filter(Boolean);

  return url.replace(
    CLOUDINARY_UPLOAD_MARKER,
    `${CLOUDINARY_UPLOAD_MARKER}${transformations.join(",")}/`,
  );
}

/** A bright, soft crop that remains legible inside the card headline letters. */
export function cloudinaryMask(url: string): string {
  if (!isCloudinaryImage(url)) return url;

  return url.replace(
    CLOUDINARY_UPLOAD_MARKER,
    `${CLOUDINARY_UPLOAD_MARKER}f_auto,q_auto,w_600,h_400,c_fill,g_auto/e_blur:500,e_brightness:35,e_saturation:30/`,
  );
}
