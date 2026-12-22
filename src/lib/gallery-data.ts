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
import living1 from "@/assets/seo-gallery/living1.png";
import living2 from "@/assets/seo-gallery/living2.jpeg";
import living3 from "@/assets/seo-gallery/living3.jpeg";
import living4 from "@/assets/seo-gallery/living4.jpeg";
import tvunit1 from "@/assets/seo-gallery/tvunit1.png";
import tvunit2 from "@/assets/seo-gallery/tvunit2.png";
import tvunit3 from "@/assets/seo-gallery/tvunit3.png";
import tvunit4 from "@/assets/seo-gallery/tvunit4.png";
import tvunit5 from "@/assets/seo-gallery/tvunit5.png";
import tvunit6 from "@/assets/seo-gallery/tvunit6.png";
import pooja1 from "@/assets/seo-gallery/pooja1.jpeg";
import pooja2 from "@/assets/seo-gallery/pooja2.png";
import pooja3 from "@/assets/seo-gallery/pooja3.png";
import pooja4 from "@/assets/seo-gallery/pooja4.png";
import pooja5 from "@/assets/seo-gallery/pooja5.png";
import pooja6 from "@/assets/seo-gallery/pooja6.png";
import pooja7 from "@/assets/seo-gallery/pooja7.png";
import pooja8 from "@/assets/seo-gallery/pooja8.png";
import pooja9 from "@/assets/seo-gallery/pooja9.png";
import pooja10 from "@/assets/seo-gallery/pooja10.jpeg";
import dining1 from "@/assets/seo-gallery/dining1.png";
import dining2 from "@/assets/seo-gallery/dining2.png";
import dining3 from "@/assets/seo-gallery/dining3.jpeg";
import crockery1 from "@/assets/seo-gallery/crockery1.jpeg";
import study1 from "@/assets/seo-gallery/study1.jpeg";
import study2 from "@/assets/seo-gallery/study2.jpeg";
import study3 from "@/assets/seo-gallery/study3.jpeg";
import study4 from "@/assets/seo-gallery/study4.jpeg";
import ceiling1 from "@/assets/seo-gallery/ceiling1.jpeg";
import ceiling2 from "@/assets/seo-gallery/ceiling2.jpeg";
import ceiling3 from "@/assets/seo-gallery/ceiling3.jpeg";
import dressing1 from "@/assets/seo-gallery/dressing1.jpeg";
import dressing2 from "@/assets/seo-gallery/dressing2.jpeg";

export type GalleryItem =
  | {
      type?: "image";
      src: StaticImageData;
      alt: string;
    }
  | {
      type: "video";
      videoSrc: string;
      alt: string;
    };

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
      {
        type: "video",
        videoSrc: "/videos/kitchen-walkthrough1.mp4",
        alt: "Modular kitchen walkthrough with tandem drawers, wicker baskets & hydraulic lift-up cabinets",
      },
      {
        type: "video",
        videoSrc: "/videos/kitchen-walkthrough2.mp4",
        alt: "Modular kitchen walkthrough with G-profile cabinets, Hettich wicker basket & tall pantry",
      },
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
  {
    id: "living-tv",
    label: "Living & TV Units",
    items: [
      { src: living1, alt: "Modern living room interior" },
      { src: tvunit1, alt: "Fluted panel TV unit with backlit marble" },
      { src: living2, alt: "Living room with decorative partition" },
      { src: tvunit2, alt: "Floating TV console with warm cove lighting" },
      { src: living3, alt: "Spacious contemporary living area" },
      { src: tvunit3, alt: "Minimalist TV unit and display shelves" },
      { src: living4, alt: "Living room entrance and seating layout" },
      { src: tvunit4, alt: "Feature wall TV unit with storage" },
      { src: tvunit5, alt: "Modern entertainment wall unit" },
      { src: tvunit6, alt: "Wood and marble TV console design" },
    ],
  },
  {
    id: "pooja",
    label: "Pooja Rooms",
    items: [
      { src: pooja1, alt: "Traditional pooja room with wooden mandir" },
      { src: pooja2, alt: "Pooja unit with CNC jaali doors" },
      { src: pooja3, alt: "Modern pooja cabinet with warm backlighting" },
      { src: pooja4, alt: "Compact wall-mounted pooja mandir" },
      { src: pooja5, alt: "Wooden pooja room with brass bell accents" },
      { src: pooja6, alt: "Pooja unit with drawers and storage" },
      { src: pooja7, alt: "Contemporary pooja room design" },
      { src: pooja8, alt: "Backlit Om panel pooja mandir" },
      { src: pooja9, alt: "Fluted wood pooja room interior" },
      { src: pooja10, alt: "Dedicated pooja room with glass shutters" },
    ],
  },
  {
    id: "dining-crockery",
    label: "Dining & Crockery",
    items: [
      { src: dining1, alt: "Modern dining room interior with lighting" },
      { src: dining2, alt: "Dining space with custom crockery unit" },
      { src: dining3, alt: "Family dining area with pendant lights" },
      { src: crockery1, alt: "Glass-front crockery display unit with LED lighting" },
    ],
  },
  {
    id: "study-office",
    label: "Study & Home Office",
    items: [
      { src: study1, alt: "Custom study table with overhead bookshelves" },
      { src: study2, alt: "Compact bedroom study corner" },
      { src: study3, alt: "Modern home office desk and storage" },
      { src: study4, alt: "Ergonomic study and workstation setup" },
    ],
  },
  {
    id: "ceilings",
    label: "False Ceilings",
    items: [
      { src: ceiling1, alt: "Designer gypsum false ceiling with warm cove lighting" },
      { src: ceiling2, alt: "Living room false ceiling with recessed spotlights" },
      { src: ceiling3, alt: "Modern multi-level false ceiling design" },
    ],
  },
  {
    id: "dressing-vanity",
    label: "Dressing & Vanity",
    items: [
      { src: dressing1, alt: "Custom dressing unit with backlit mirror and fluted paneling" },
      { src: dressing2, alt: "Modern vanity mirror and storage drawers" },
    ],
  },
];
