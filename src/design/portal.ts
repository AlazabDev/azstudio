// Public navigation only. Never put Autodesk or Nextcloud credentials in VITE_*.
export function validPortalUrl(value?: string): string | undefined {
  if (!value) return;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) return;
    return url.href;
  } catch { return; }
}
export const portalUrl = validPortalUrl(import.meta.env.VITE_FORMA_HUB_URL);
