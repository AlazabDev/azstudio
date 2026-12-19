// Eager URL imports are resolved and fingerprinted by Vite. Image pixels load only when requested.
const photos = import.meta.glob<string>("../assets/designs/*.jpg", { eager: true, import: "default", query: "?url" });
export const localDesigns = Object.entries(photos).map(([path, url]) => ({
  name: path.split("/").pop()!.replace(/\.jpg$/, ""),
  url,
})).sort((a, b) => a.name.localeCompare(b.name));
export const localByName = new Map(localDesigns.map(item => [item.name, item.url]));
export const featuredNames = ["designs_014", "designs_129", "designs_404", "designs_038", "designs_227", "designs_454"];
