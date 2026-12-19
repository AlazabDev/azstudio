import { cloudinaryImage, cloudinaryMask, isCloudinaryImage } from "@/lib/cloudinary";

export interface Project {
  id: string;
  titleTop: string;
  titleMasked: string;
  image: string;
  discipline: string;
  service: string;
  description: string;
  gallery: string[];
}

/** Card thumbnails and full-bleed project heroes need different image sizes. */
export const imageAt = (url: string, width: number): string =>
  isCloudinaryImage(url)
    ? cloudinaryImage(url, width)
    : url.replace(/w=\d+/, `w=${width}`);

/** A soft, lifted version of the project photo for the masked card headline. */
export const maskImage = (url: string): string =>
  isCloudinaryImage(url)
    ? cloudinaryMask(url)
    : `${imageAt(url, 600)}&blur=60&bri=25&sat=30`;

export const projects: Project[] = [
  {
    id: "abu-auf-retail",
    titleTop: "Retail\nExperience",
    titleMasked: "Abu Auf\nRetail.",
    image: "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780885292/abuauf-018_tsqxlo.jpg",
    discipline: "Retail Design",
    service: "Interior Design & Fit-out",
    description:
      "A warm retail environment shaped by illuminated shelving, natural timber tones and clear circulation. Display, storage and customer movement are brought together in one consistent visual language, from the central islands to the smallest product shelf.",
    gallery: [
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780885292/abuauf-018_tsqxlo.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780884754/abuauf-002_wuo7og.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780885297/abuauf-003_zulxfh.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780885960/abuauf-013_tp9k8h.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780885350/abuauf-020_plxqa1.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780885182/abuauf-028_bgngxg.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780885200/abuauf-033_x6sr0v.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780885891/abuauf-041_jwymvu.jpg",
    ],
  },
  {
    id: "bespoke-wardrobes",
    titleTop: "Made to\nMeasure",
    titleMasked: "Bespoke\nWardrobes.",
    image: "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056490/spamakers-0008_vuhoa0.jpg",
    discipline: "Custom Furniture",
    service: "Design & Manufacturing",
    description:
      "Wardrobes composed around the room rather than placed inside it. Full-height doors, considered internal storage and a restrained mix of glass, timber and metal give each composition a practical rhythm and a quiet architectural presence.",
    gallery: [
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056490/spamakers-0008_vuhoa0.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056471/spamakers-0010_tojsem.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056487/spamakers-0011_rurhp9.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056483/spamakers-0016_utotwt.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056474/spamakers-0017_ockkdd.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056475/spamakers-0018_qrscvh.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056484/spamakers-0024_snpe1t.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796056480/spamakers-0004_geoavk.jpg",
    ],
  },
  {
    id: "workplace-interiors",
    titleTop: "Light-filled\nWorkspace",
    titleMasked: "Office\nInteriors.",
    image: "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061570/projects-0146_pv112p.jpg",
    discipline: "Workplace",
    service: "Interior Design",
    description:
      "An open workplace arranged around daylight, long shared surfaces and uncluttered views. Pale finishes and warm timber soften the working environment, while integrated storage keeps the perimeter calm and the plan flexible.",
    gallery: [
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061570/projects-0146_pv112p.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061557/projects-0143_hqqf7k.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061560/projects-0144_hddsqo.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061574/projects-0147_si6kss.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061572/projects-0148_bzca5n.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061576/projects-0149_wucomk.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061578/projects-0150_f66a83.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1796061578/projects-0151_m5mhu3.jpg",
    ],
  },
  {
    id: "storage-systems",
    titleTop: "Industrial\nStorage",
    titleMasked: "Shelving\nSystems.",
    image: "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780888324/shelves-008_nwlywt.jpg",
    discipline: "Storage Solutions",
    service: "Supply & Installation",
    description:
      "High-capacity shelving planned for order, access and durability. The collection moves from warehouse-scale racking to adaptable wall systems, using a clear structural grid to make demanding storage feel straightforward.",
    gallery: [
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780888324/shelves-008_nwlywt.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780888275/shelves-002_qzwprd.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780888281/shelves-003_pp6wtt.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780888488/shelves-006_wsiqwr.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780888310/shelves-009_lg1u7u.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780888415/shelves-011_b7mmya.jpg",
      "https://res.cloudinary.com/dxtrf2azn/image/upload/v1780888333/shelves-012_uyljnq.jpg",
    ],
  },
];
