import materialsData from "@/assets/cloudinary/materials.json";
import modernData from "@/assets/cloudinary/modern.json";
import projectsData from "@/assets/cloudinary/az.json";
import retailData from "@/assets/cloudinary/img.json";

export type LibraryCategory =
  | "marble"
  | "wood"
  | "modern"
  | "projects"
  | "retail";

interface SourceAsset {
  asset_id?: string;
  public_id: string;
  asset_folder: string;
  secure_url: string;
  format: string;
  bytes: number;
  status?: string;
}

interface SourceCollection {
  assets: SourceAsset[];
}

export interface LibraryAsset {
  id: string;
  publicId: string;
  name: string;
  url: string;
  format: string;
  category: LibraryCategory;
  collectionLabel: string;
  folder: string;
}

export const LIBRARY_FILTERS: Array<{
  id: "all" | LibraryCategory;
  label: string;
}> = [
  { id: "all", label: "All" },
  { id: "marble", label: "Marble & Stone" },
  { id: "wood", label: "Wood Finishes" },
  { id: "modern", label: "Modern Designs" },
  { id: "projects", label: "Project References" },
  { id: "retail", label: "Retail & Shelving" },
];

const CATEGORY_LABELS: Record<LibraryCategory, string> = {
  marble: "Marble & Stone",
  wood: "Wood Finishes",
  modern: "Modern Designs",
  projects: "Project References",
  retail: "Retail & Shelving",
};

export function formatAssetName(publicId: string): string {
  const withoutHash = publicId.replace(/_[a-z0-9]{5,}$/i, "");
  const words = withoutHash.replace(/[-_]+/g, " ").trim();
  return words.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function collect(
  source: SourceCollection,
  category: LibraryCategory | ((folder: string) => LibraryCategory),
): LibraryAsset[] {
  return source.assets
    .filter((asset) => asset.bytes > 0 && asset.status !== "archived")
    .map((asset) => {
      const assetCategory =
        typeof category === "function" ? category(asset.asset_folder) : category;

      return {
        id: asset.asset_id ?? `${assetCategory}-${asset.public_id}`,
        publicId: asset.public_id,
        name: formatAssetName(asset.public_id),
        url: asset.secure_url,
        format: asset.format.toUpperCase(),
        category: assetCategory,
        collectionLabel: CATEGORY_LABELS[assetCategory],
        folder: asset.asset_folder,
      };
    });
}

export const libraryAssets: LibraryAsset[] = [
  ...collect(materialsData, (folder) =>
    folder.includes("wood") ? "wood" : "marble",
  ),
  ...collect(modernData, "modern"),
  ...collect(projectsData, "projects"),
  ...collect(retailData, "retail"),
];
