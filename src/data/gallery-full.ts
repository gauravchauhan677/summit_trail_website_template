import { ImageCategory } from "@/lib/image";

export type GalleryCategory = "all" | "summits" | "lakes" | "camps" | "passes";

export interface GalleryPhoto {
  id: string;
  title: string;
  category: GalleryCategory;
  categoryLabel: string;
  location: string;
  caption: string;
  image: {
    category: ImageCategory;
    filename: string;
  };
  spanClass?: string;
}

export const galleryFullData: GalleryPhoto[] = [
  {
    id: "g-1",
    title: "Mount Shivling Apex",
    category: "summits",
    categoryLabel: "Mountain Summits",
    location: "Tapovan, 4,463m",
    caption: "Golden morning sun illuminating Mount Shivling's vertical granite peak.",
    image: { category: "hero", filename: "himalayan-summit" },
    spanClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "g-2",
    title: "Kedartal Glacial Basin",
    category: "lakes",
    categoryLabel: "Glacial Lakes",
    location: "Kedartal Lake, 4,750m",
    caption: "Emerald waters reflecting Mount Thalay Sagar and Bhrigupanth.",
    image: { category: "treks", filename: "kedartal" },
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g-3",
    title: "Gaumukh Glacier Ice Cave",
    category: "passes",
    categoryLabel: "High Passes",
    location: "Gaumukh Snout, 4,000m",
    caption: "The majestic icy cavern where the Bhagirathi River emerges.",
    image: { category: "treks", filename: "gaumukh-tapovan" },
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g-4",
    title: "Gangotri Sacred Valley",
    category: "camps",
    categoryLabel: "Camp Life",
    location: "Gangotri National Park",
    caption: "Dense pine and birch woodlands along the ancient pilgrim route.",
    image: { category: "gallery", filename: "gangotri-sanctuary" },
    spanClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "g-5",
    title: "Dayara Bugyal Meadows",
    category: "camps",
    categoryLabel: "Camp Life",
    location: "Dayara Bugyal, 3,750m",
    caption: "Endless rolling green grasslands facing Bandarpoonch peak.",
    image: { category: "treks", filename: "dayara-bugyal" },
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g-6",
    title: "Vasuki Tal Reflections",
    category: "lakes",
    categoryLabel: "Glacial Lakes",
    location: "Vasuki Tal, 4,880m",
    caption: "High-altitude glacial lake at the base of Mount Satopanth.",
    image: { category: "treks", filename: "nandanvan-vasukital" },
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g-7",
    title: "Auden's Col Ice Ridge",
    category: "passes",
    categoryLabel: "High Passes",
    location: "Auden's Col Pass, 5,490m",
    caption: "Technical fixed-rope traverse across crevassed Khatling Glacier.",
    image: { category: "treks", filename: "audens-col" },
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g-8",
    title: "Kyarkoti Secret Valley",
    category: "camps",
    categoryLabel: "Camp Life",
    location: "Harsil Valley, 4,100m",
    caption: "Hidden alpine meadow in Harsil along the Kakora Nala.",
    image: { category: "treks", filename: "kyarkoti" },
    spanClass: "md:col-span-1 md:row-span-1",
  },
];
