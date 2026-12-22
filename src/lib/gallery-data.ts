import type { StaticImageData } from "next/image";
import kitchen1 from "@/assets/seo-gallery/kitchen1.png";
import kitchen2 from "@/assets/seo-gallery/kitchen2.jpeg";
import kitchen3 from "@/assets/seo-gallery/kitchen3.jpeg";
import kitchen4 from "@/assets/seo-gallery/kitchen4.png";
import kitchen5 from "@/assets/seo-gallery/kitchen5.png";
import kitchen6 from "@/assets/seo-gallery/kitchen6.png";
import kitchen10 from "@/assets/seo-gallery/kitchen10.png";
import kitchen11 from "@/assets/seo-gallery/kitchen11.jpeg";
import kitchen16 from "@/assets/seo-gallery/kitchen16.png";
import bedroom1 from "@/assets/seo-gallery/bedroom1.png";
import bedroom2 from "@/assets/seo-gallery/bedroom2.png";
import bedroom3 from "@/assets/seo-gallery/bedroom3.png";
import bedroom5 from "@/assets/seo-gallery/bedroom5.jpeg";
import bedroom8 from "@/assets/seo-gallery/bedroom8.jpeg";
import bedroom9 from "@/assets/seo-gallery/bedroom9.png";
import wardrobe1 from "@/assets/seo-gallery/wardrobe1.png";
import wardrobe2 from "@/assets/seo-gallery/wardrobe2.png";

export interface GalleryItem {
  src: StaticImageData;
  alt: string;
}

export interface GalleryCategory {
  id: string;
  label: string;
  items: GalleryItem[];
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    id: "kitchens",
    label: "Modular Kitchens",
    items: [
      { src: kitchen1, alt: "L-shaped modular kitchen with overhead storage" },
      { src: kitchen2, alt: "Island modular kitchen with breakfast counter" },
      { src: kitchen3, alt: "Modern modular kitchen with chimney and hob" },
      { src: kitchen4, alt: "Modular kitchen cabinets in warm wood finish" },
      { src: kitchen5, alt: "Two-tone modular kitchen design" },
      { src: kitchen6, alt: "Modular kitchen with organized drawer accessories" },
      { src: kitchen10, alt: "Modular kitchen with tall pantry unit" },
      { src: kitchen11, alt: "Luxury island modular kitchen" },
      { src: kitchen16, alt: "Contemporary modular kitchen layout" },
    ],
  },
  {
    id: "bedrooms",
    label: "Bedrooms & Wardrobes",
    items: [
      { src: bedroom8, alt: "Luxury master bedroom with chevron paneling" },
      { src: bedroom1, alt: "Modern bedroom with custom wardrobe" },
      { src: bedroom5, alt: "Master bedroom suite with upholstered headboard" },
      { src: wardrobe1, alt: "Floor-to-ceiling modular wardrobe" },
      { src: bedroom2, alt: "Minimalist bedroom interior" },
      { src: wardrobe2, alt: "Custom wardrobe with loft storage" },
      { src: bedroom3, alt: "Cozy bedroom with sliding wardrobe" },
      { src: bedroom9, alt: "Contemporary bedroom with cove lighting" },
    ],
  },
];
