import type { StaticImageData } from "next/image";
import interior1 from "@/assets/seo-gallery/interior1.jpeg";
import kitchen1 from "@/assets/seo-gallery/kitchen1.png";
import kitchen10 from "@/assets/seo-gallery/kitchen10.png";
import kitchen11 from "@/assets/seo-gallery/kitchen11.jpeg";
import bedroom1 from "@/assets/seo-gallery/bedroom1.png";
import bedroom2 from "@/assets/seo-gallery/bedroom2.png";
import bedroom3 from "@/assets/seo-gallery/bedroom3.png";
import bedroom4 from "@/assets/seo-gallery/bedroom4.png";
import bedroom5 from "@/assets/seo-gallery/bedroom5.jpeg";
import bedroom6 from "@/assets/seo-gallery/bedroom6.png";
import bedroom7 from "@/assets/seo-gallery/bedroom7.png";
import bedroom8 from "@/assets/seo-gallery/bedroom8.jpeg";
import bedroom9 from "@/assets/seo-gallery/bedroom9.png";
import bedroom10 from "@/assets/seo-gallery/bedroom10.png";
import bedroom11 from "@/assets/seo-gallery/bedroom11.png";
import bedroom12 from "@/assets/seo-gallery/bedroom12.jpeg";
import dining1 from "@/assets/seo-gallery/dining1.png";
import dining2 from "@/assets/seo-gallery/dining2.png";
import dining3 from "@/assets/seo-gallery/dining3.jpeg";
import ceiling1 from "@/assets/seo-gallery/ceiling1.jpeg";
import ceiling2 from "@/assets/seo-gallery/ceiling2.jpeg";
import dressing1 from "@/assets/seo-gallery/dressing1.jpeg";
import dressing2 from "@/assets/seo-gallery/dressing2.jpeg";

export interface KeywordSeoImage {
  src: string | StaticImageData;
  alt: string;
  portrait: boolean;
}

export interface KeywordSeoEntry {
  slug: string;
  keyword: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  images: [KeywordSeoImage, KeywordSeoImage, KeywordSeoImage];
  seoTitle: string;
  seoDescription: string;
}

export const KEYWORD_SEO_PAGES: KeywordSeoEntry[] = [
  {
    slug: "interior-designers-in-thanjavur",
    keyword: "interior designers in Thanjavur",
    badge: "Thanjavur Studio",
    title: "Interior Designers in Thanjavur",
    description:
      "Transform your home or commercial space with Kolorstones Home Interiors — Thanjavur's trusted studio for end-to-end interior design, custom modular kitchens, wardrobes, false ceilings, and turnkey execution.",
    highlights: [
      "Custom 3D designs tailored for 1BHK, 2BHK, 3BHK homes & villas in Thanjavur",
      "BWR waterproof plywood, branded hardware & factory-finished modular woodwork",
      "Transparent pricing, dedicated site supervision & on-time turnkey handover",
    ],
    images: [
      { src: interior1, alt: "Living and dining interior design in Thanjavur", portrait: false },
      { src: kitchen1, alt: "Modular kitchen design in Thanjavur", portrait: false },
      { src: bedroom1, alt: "Modern bedroom interior in Thanjavur", portrait: false },
    ],
    seoTitle: "Interior Designers in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Looking for interior designers in Thanjavur? Kolorstones Home Interiors delivers custom 3D design, modular kitchens, wardrobes & turnkey home interiors.",
  },
  {
    slug: "best-interior-designers-in-thanjavur",
    keyword: "best interior designers in Thanjavur",
    badge: "Top Rated",
    title: "Best Interior Designers in Thanjavur",
    description:
      "Rated among the best interior designers in Thanjavur for thoughtful space planning, premium finishes, and transparent execution. Every project is crafted to balance aesthetics, durability, and everyday comfort.",
    highlights: [
      "150+ residential & commercial interiors delivered across Thanjavur",
      "Dedicated project manager with regular site progress updates",
      "10-year warranty on modular woodwork and branded fittings",
    ],
    images: [
      { src: bedroom8, alt: "Luxury bedroom interior in Thanjavur", portrait: true },
      { src: dining1, alt: "Contemporary dining space in Thanjavur", portrait: false },
      { src: kitchen10, alt: "Premium modular kitchen in Thanjavur", portrait: false },
    ],
    seoTitle: "Best Interior Designers in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Discover why homeowners choose Kolorstones as the best interior designers in Thanjavur for modular kitchens, bedrooms, and full home interiors.",
  },
  {
    slug: "top-interior-designers-in-thanjavur",
    keyword: "top interior designers in Thanjavur",
    badge: "Full-Service Studio",
    title: "Top Interior Designers in Thanjavur",
    description:
      "From modern apartments to traditional South Indian villas, our studio brings architectural precision and warm material palettes together for homes that age gracefully.",
    highlights: [
      "In-house 3D visualization before a single board is cut",
      "Curated laminates, veneers, fluted panels & ambient lighting",
      "End-to-end execution covering carpentry, electrical & false ceiling",
    ],
    images: [
      { src: bedroom5, alt: "Master bedroom design in Thanjavur", portrait: false },
      { src: dining2, alt: "Modern dining area in Thanjavur", portrait: false },
      { src: ceiling2, alt: "False ceiling lighting design in Thanjavur", portrait: false },
    ],
    seoTitle: "Top Interior Designers in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Work with top interior designers in Thanjavur. Custom 3D concepts, modular kitchens, wardrobes, and turnkey execution by Kolorstones.",
  },
  {
    slug: "interior-design-company-in-thanjavur",
    keyword: "interior design company in Thanjavur",
    badge: "Turnkey Company",
    title: "Interior Design Company in Thanjavur",
    description:
      "As a full-service interior design company in Thanjavur, Kolorstones handles everything under one roof — site measurement, 3D design, material selection, factory fabrication, and final handover.",
    highlights: [
      "Single point of contact from concept to handover",
      "Itemized quotation with zero hidden costs",
      "Serving Thanjavur, Vallam, Medical College Road & nearby towns",
    ],
    images: [
      { src: ceiling1, alt: "Designer false ceiling with cove lighting", portrait: true },
      { src: kitchen11, alt: "Island modular kitchen by Kolorstones", portrait: false },
      { src: bedroom2, alt: "Minimalist bedroom interior", portrait: false },
    ],
    seoTitle: "Interior Design Company in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Kolorstones is a trusted interior design company in Thanjavur offering turnkey home interiors, modular kitchens, and commercial spaces.",
  },
  {
    slug: "home-interior-designers-in-thanjavur",
    keyword: "home interior designers in Thanjavur",
    badge: "Home Interiors",
    title: "Home Interior Designers in Thanjavur",
    description:
      "Your home should reflect how your family lives. Our home interior designers in Thanjavur design welcoming living rooms, ergonomic kitchens, serene bedrooms, and custom pooja units.",
    highlights: [
      "Tailored layouts for 1BHK, 2BHK, 3BHK & independent houses",
      "Smart storage solutions for compact and spacious homes alike",
      "Easy-to-maintain finishes suited for Tamil Nadu weather",
    ],
    images: [
      { src: bedroom3, alt: "Cozy home bedroom interior in Thanjavur", portrait: false },
      { src: dining3, alt: "Family dining room interior", portrait: false },
      { src: bedroom4, alt: "Guest bedroom and wardrobe design", portrait: false },
    ],
    seoTitle: "Home Interior Designers in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Expert home interior designers in Thanjavur for living rooms, modular kitchens, bedrooms, wardrobes, and pooja rooms.",
  },
  {
    slug: "interior-designers-near-me",
    keyword: "interior designers near me",
    badge: "Local Studio",
    title: "Interior Designers Near You in Thanjavur & Delta Region",
    description:
      "Based in Nanjikottai, Thanjavur, Kolorstones Home Interiors is your nearby design and execution partner serving Thanjavur, Trichy, Kumbakonam, Pattukkottai, and surrounding towns.",
    highlights: [
      "Free on-site visit and measurement in Thanjavur & nearby areas",
      "Local studio support for material & finish selection",
      "Fast turnaround with dedicated regional carpentry teams",
    ],
    images: [
      { src: dressing1, alt: "Custom dressing unit with backlit mirror", portrait: true },
      { src: bedroom6, alt: "Modern bedroom with wardrobe", portrait: false },
      { src: kitchen1, alt: "L-shaped modular kitchen", portrait: false },
    ],
    seoTitle: "Interior Designers Near Me | Kolorstones Home Interiors Thanjavur",
    seoDescription:
      "Searching for interior designers near me? Visit Kolorstones Home Interiors in Nanjikottai, Thanjavur for a free consultation and 3D quote.",
  },
  {
    slug: "interior-decorators-in-thanjavur",
    keyword: "interior decorators in Thanjavur",
    badge: "Decor & Styling",
    title: "Interior Decorators in Thanjavur",
    description:
      "Elevate your existing or new home with curated wall paneling, false ceilings, ambient lighting, custom furniture, and soft furnishings designed by our interior decorators in Thanjavur.",
    highlights: [
      "Fluted wall panels, accent wallpapers & backlit mirrors",
      "Warm cove lighting, chandeliers & false ceiling designs",
      "Custom TV units, crockery displays & foyer styling",
    ],
    images: [
      { src: bedroom7, alt: "Styled bedroom with wall paneling", portrait: false },
      { src: interior1, alt: "Decorated living and dining area", portrait: false },
      { src: bedroom9, alt: "Contemporary bedroom decor", portrait: false },
    ],
    seoTitle: "Interior Decorators in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Creative interior decorators in Thanjavur for wall paneling, false ceilings, lighting, custom furniture, and complete home styling.",
  },
  {
    slug: "interior-design-services-thanjavur",
    keyword: "interior design services Thanjavur",
    badge: "Our Services",
    title: "Interior Design Services in Thanjavur",
    description:
      "We offer comprehensive interior design services in Thanjavur — from modular kitchens and wardrobes to TV units, pooja rooms, false ceilings, and complete turnkey home renovations.",
    highlights: [
      "Modular kitchens, wardrobes, TV units & pooja room designs",
      "3D concept design, material sourcing & turnkey execution",
      "Residential, office, clinic, showroom & cafe interiors",
    ],
    images: [
      { src: dressing2, alt: "Vanity and dressing unit interior", portrait: true },
      { src: bedroom10, alt: "Bedroom with custom storage", portrait: false },
      { src: kitchen10, alt: "Modular kitchen with tall unit", portrait: false },
    ],
    seoTitle: "Interior Design Services Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Explore complete interior design services in Thanjavur: modular kitchens, wardrobes, bedrooms, living rooms, and turnkey execution.",
  },
  {
    slug: "residential-interior-designers-thanjavur",
    keyword: "residential interior designers Thanjavur",
    badge: "Residential",
    title: "Residential Interior Designers in Thanjavur",
    description:
      "Specializing in residential interior design across Thanjavur, we turn new houses, apartments, and villas into warm, clutter-free homes built for long-term family living.",
    highlights: [
      "Complete 1BHK, 2BHK, 3BHK & villa interior packages",
      "Ergonomic kitchens, sliding wardrobes & kids room designs",
      "Traditional pooja room integration with modern aesthetics",
    ],
    images: [
      { src: bedroom11, alt: "Residential master bedroom suite", portrait: false },
      { src: bedroom12, alt: "Residential bedroom with study & wardrobe", portrait: false },
      { src: dining1, alt: "Residential dining space", portrait: false },
    ],
    seoTitle: "Residential Interior Designers Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Trusted residential interior designers in Thanjavur for apartments, villas, and independent homes. Book a free design consultation.",
  },
  {
    slug: "affordable-interior-designers-in-thanjavur",
    keyword: "affordable interior designers in Thanjavur",
    badge: "Value & Quality",
    title: "Affordable Interior Designers in Thanjavur",
    description:
      "Great design doesn't have to stretch your budget. Our affordable interior designers in Thanjavur offer transparent, value-engineered packages without compromising on plywood grade or hardware quality.",
    highlights: [
      "Flexible packages tailored to your budget and room priorities",
      "Clear per-sq-ft estimates with no surprise add-ons",
      "Durable BWR ply & soft-close hardware built to last",
    ],
    images: [
      { src: bedroom1, alt: "Budget-friendly modern bedroom interior", portrait: false },
      { src: kitchen1, alt: "Affordable modular kitchen in Thanjavur", portrait: false },
      { src: bedroom2, alt: "Clean, functional bedroom design", portrait: false },
    ],
    seoTitle: "Affordable Interior Designers in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Looking for affordable interior designers in Thanjavur? Get transparent pricing, quality BWR ply, and turnkey execution with Kolorstones.",
  },
];

export function getKeywordSeo(slug: string): KeywordSeoEntry | undefined {
  return KEYWORD_SEO_PAGES.find((entry) => entry.slug === slug);
}
