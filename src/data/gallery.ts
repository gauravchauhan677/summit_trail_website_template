import { ImageCategory } from "@/lib/image";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  image: {
    category: ImageCategory;
    filename: string;
  };
  spanClass?: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Mount Shivling Sunrise",
    caption: "Golden morning sun touching the apex of Shivling Peak from Tapovan meadow.",
    location: "Tapovan, 4,463m",
    image: { category: "hero", filename: "himalayan-summit" },
    spanClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "gal-2",
    title: "Kedartal Emerald Waters",
    caption: "Still glacial waters reflecting Mount Thalay Sagar's vertical granite face.",
    location: "Kedartal Lake, 4,750m",
    image: { category: "treks", filename: "kedartal" },
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "gal-3",
    title: "Gaumukh Glacier Mouth",
    caption: "The mighty ice cave where the sacred Bhagirathi River originates.",
    location: "Gaumukh, 4,000m",
    image: { category: "treks", filename: "gaumukh-tapovan" },
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "gal-4",
    title: "Gangotri Valley Sanctuary",
    caption: "Pristine pine and deodar forests bordering the sacred Bhagirathi valley.",
    location: "Gangotri National Park",
    image: { category: "gallery", filename: "gangotri-sanctuary" },
    spanClass: "md:col-span-2 md:row-span-1",
  },
];
