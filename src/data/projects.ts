/** Image utility retained for the template's legacy card component. */
export const imageAt = (url: string, width: number): string =>
  url.includes("res.cloudinary.com/") ? url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`) : url;
export const maskImage = (url: string): string => imageAt(url, 600);
