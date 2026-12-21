import type { StaticImageData } from "next/image";
import interior1 from "@/assets/seo-gallery/interior1.jpeg";
import kitchen1 from "@/assets/seo-gallery/kitchen1.png";
import kitchen2 from "@/assets/seo-gallery/kitchen2.jpeg";
import kitchen3 from "@/assets/seo-gallery/kitchen3.jpeg";
import kitchen4 from "@/assets/seo-gallery/kitchen4.png";
import kitchen5 from "@/assets/seo-gallery/kitchen5.png";
import kitchen6 from "@/assets/seo-gallery/kitchen6.png";
import kitchen7 from "@/assets/seo-gallery/kitchen7.jpeg";
import kitchen8 from "@/assets/seo-gallery/kitchen8.png";
import kitchen9 from "@/assets/seo-gallery/kitchen9.png";
import kitchen10 from "@/assets/seo-gallery/kitchen10.png";
import kitchen11 from "@/assets/seo-gallery/kitchen11.jpeg";
import kitchen12 from "@/assets/seo-gallery/kitchen12.png";
import kitchen13 from "@/assets/seo-gallery/kitchen13.png";
import kitchen14 from "@/assets/seo-gallery/kitchen14.png";
import kitchen15 from "@/assets/seo-gallery/kitchen15.png";
import kitchen16 from "@/assets/seo-gallery/kitchen16.png";
import kitchen17 from "@/assets/seo-gallery/kitchen17.png";
import kitchen18 from "@/assets/seo-gallery/kitchen18.png";
import kitchen19 from "@/assets/seo-gallery/kitchen19.png";
import kitchen20 from "@/assets/seo-gallery/kitchen20.png";
import kitchen21 from "@/assets/seo-gallery/kitchen21.png";
import kitchen22 from "@/assets/seo-gallery/kitchen22.png";
import kitchen23 from "@/assets/seo-gallery/kitchen23.png";
import kitchen24 from "@/assets/seo-gallery/kitchen24.png";
import kitchen25 from "@/assets/seo-gallery/kitchen25.png";
import kitchen26 from "@/assets/seo-gallery/kitchen26.png";
import kitchen27 from "@/assets/seo-gallery/kitchen27.png";
import kitchen28 from "@/assets/seo-gallery/kitchen28.png";
import kitchen29 from "@/assets/seo-gallery/kitchen29.png";
import kitchen30 from "@/assets/seo-gallery/kitchen30.png";
import kitchen31 from "@/assets/seo-gallery/kitchen31.png";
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
  {
    slug: "modular-kitchen-in-thanjavur",
    keyword: "modular kitchen in Thanjavur",
    badge: "Modular Kitchens",
    title: "Modular Kitchen in Thanjavur",
    description:
      "Upgrade your cooking space with a custom modular kitchen in Thanjavur designed for Indian cooking. We build ergonomic L-shaped, U-shaped, parallel, and island kitchens using BWR waterproof plywood and soft-close hardware.",
    highlights: [
      "BWR waterproof plywood & HDHMR shutters built for daily Indian cooking",
      "Soft-close tandem drawers, corner carousels & tall pantry units",
      "3D kitchen layout, chimney/hob integration & clean installation",
    ],
    images: [
      { src: kitchen2, alt: "Island modular kitchen in Thanjavur", portrait: false },
      { src: kitchen3, alt: "Modern L-shaped modular kitchen", portrait: false },
      { src: kitchen4, alt: "Modular kitchen with upper cabinets", portrait: false },
    ],
    seoTitle: "Modular Kitchen in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom modular kitchen in Thanjavur with BWR waterproof ply, soft-close fittings, and turnkey installation by Kolorstones Home Interiors.",
  },
  {
    slug: "modular-kitchen-designers-in-thanjavur",
    keyword: "modular kitchen designers in Thanjavur",
    badge: "Kitchen Specialists",
    title: "Modular Kitchen Designers in Thanjavur",
    description:
      "Our modular kitchen designers in Thanjavur plan every inch around your workflow — from the golden work triangle to appliance placement, under-cabinet lighting, and easy-to-clean finishes.",
    highlights: [
      "Personalized 3D kitchen renders before fabrication begins",
      "Acrylic, matte laminate, membrane & PU finish options",
      "Dedicated site measurement and plumbing/electrical coordination",
    ],
    images: [
      { src: kitchen5, alt: "Designer modular kitchen in Thanjavur", portrait: false },
      { src: kitchen6, alt: "Two-tone modular kitchen design", portrait: false },
      { src: kitchen7, alt: "Contemporary modular kitchen layout", portrait: false },
    ],
    seoTitle: "Modular Kitchen Designers in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Work with expert modular kitchen designers in Thanjavur for ergonomic layouts, 3D visualization, and durable factory-finished cabinets.",
  },
  {
    slug: "modular-kitchen-price-in-thanjavur",
    keyword: "modular kitchen price in Thanjavur",
    badge: "Transparent Pricing",
    title: "Modular Kitchen Price in Thanjavur",
    description:
      "Get a clear, itemized modular kitchen price in Thanjavur with zero hidden charges. Whether you need a compact 8-foot kitchen or a full island setup, we tailor materials and accessories to your budget.",
    highlights: [
      "Itemized quote covering carcass, shutters, hardware & accessories",
      "Flexible material tiers from budget laminates to premium acrylic",
      "Free site visit and 3D estimate in Thanjavur & nearby towns",
    ],
    images: [
      { src: kitchen8, alt: "Value-engineered modular kitchen", portrait: false },
      { src: kitchen9, alt: "Modular kitchen with glass crockery unit", portrait: false },
      { src: kitchen12, alt: "Compact modular kitchen pricing example", portrait: false },
    ],
    seoTitle: "Modular Kitchen Price in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Check transparent modular kitchen price in Thanjavur. Get a free itemized quotation and 3D design from Kolorstones Home Interiors.",
  },
  {
    slug: "modular-kitchen-cost-per-sq-ft-thanjavur",
    keyword: "modular kitchen cost per sq ft Thanjavur",
    badge: "Cost Guide",
    title: "Modular Kitchen Cost Per Sq Ft in Thanjavur",
    description:
      "Understanding modular kitchen cost per sq ft in Thanjavur starts with the right core material and finish. We help you compare BWR ply, marine ply, and HDHMR options so you get maximum durability per square foot.",
    highlights: [
      "Clear per-sq-ft breakdown for base units, wall units & tall units",
      "Side-by-side comparison of laminate, acrylic & PU finishes",
      "No surprise installation or hardware markups",
    ],
    images: [
      { src: kitchen13, alt: "Modular kitchen base and wall units", portrait: false },
      { src: kitchen14, alt: "Modular kitchen with built-in oven", portrait: false },
      { src: kitchen15, alt: "Modular kitchen with refrigerator niche", portrait: false },
    ],
    seoTitle: "Modular Kitchen Cost Per Sq Ft Thanjavur | Kolorstones",
    seoDescription:
      "Know the exact modular kitchen cost per sq ft in Thanjavur. Compare materials, finishes, and get a free custom estimate from Kolorstones.",
  },
  {
    slug: "best-modular-kitchen-in-thanjavur",
    keyword: "best modular kitchen in Thanjavur",
    badge: "Top Quality",
    title: "Best Modular Kitchen in Thanjavur",
    description:
      "Built for longevity and everyday elegance, our kitchens combine moisture-resistant boards, precision edge-banding, and branded soft-close hardware — making Kolorstones a top choice for the best modular kitchen in Thanjavur.",
    highlights: [
      "10-year warranty on modular woodwork and branded hinges",
      "Seamless quartz & granite countertop coordination",
      "150+ satisfied homeowners across Thanjavur & the Delta region",
    ],
    images: [
      { src: kitchen16, alt: "Best modular kitchen design in Thanjavur", portrait: false },
      { src: kitchen17, alt: "Luxury modular kitchen with breakfast counter", portrait: false },
      { src: kitchen18, alt: "Modern modular kitchen with tall pantry", portrait: false },
    ],
    seoTitle: "Best Modular Kitchen in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Looking for the best modular kitchen in Thanjavur? Explore custom 3D kitchen designs, BWR ply, and 10-year warranty with Kolorstones.",
  },
  {
    slug: "modular-kitchen-near-me",
    keyword: "modular kitchen near me",
    badge: "Local Studio",
    title: "Modular Kitchen Near You in Thanjavur",
    description:
      "Searching for a modular kitchen near you? Visit Kolorstones Home Interiors in Nanjikottai, Thanjavur to explore shutter finishes, hardware samples, and get a free on-site kitchen measurement.",
    highlights: [
      "Local studio in Nanjikottai serving Thanjavur, Trichy & Kumbakonam",
      "Fast site visit, 3D design & dedicated installation team",
      "After-sales support right in your neighborhood",
    ],
    images: [
      { src: kitchen19, alt: "Modular kitchen near Thanjavur", portrait: false },
      { src: kitchen20, alt: "Custom kitchen with chimney and hob", portrait: false },
      { src: kitchen21, alt: "Bright modular kitchen with open shelving", portrait: false },
    ],
    seoTitle: "Modular Kitchen Near Me | Kolorstones Home Interiors Thanjavur",
    seoDescription:
      "Find a trusted modular kitchen studio near you in Thanjavur. Book a free site visit and 3D kitchen consultation with Kolorstones.",
  },
  {
    slug: "modular-kitchen-showroom-thanjavur",
    keyword: "modular kitchen showroom Thanjavur",
    badge: "Visit Studio",
    title: "Modular Kitchen Showroom in Thanjavur",
    description:
      "Experience finishes, soft-close channels, and storage accessories firsthand at our modular kitchen studio in Thanjavur. Our designers walk you through layouts that fit your exact kitchen dimensions.",
    highlights: [
      "Touch and compare laminates, acrylics, and glass shutters",
      "Live demos of corner units, bottle pull-outs & tandem boxes",
      "One-on-one consultation with our kitchen design team",
    ],
    images: [
      { src: kitchen22, alt: "Modular kitchen showroom display", portrait: false },
      { src: kitchen23, alt: "Wood and white modular kitchen", portrait: false },
      { src: kitchen24, alt: "Sleek handleless modular kitchen", portrait: false },
    ],
    seoTitle: "Modular Kitchen Showroom Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Visit Kolorstones modular kitchen showroom in Thanjavur to explore finishes, hardware, and custom 3D kitchen designs.",
  },
  {
    slug: "modular-kitchen-manufacturers-thanjavur",
    keyword: "modular kitchen manufacturers Thanjavur",
    badge: "Factory Finish",
    title: "Modular Kitchen Manufacturers in Thanjavur",
    description:
      "As direct modular kitchen manufacturers in Thanjavur, we eliminate middlemen and deliver factory-precision cutting, edge-banding, and clean on-site assembly for faster, neater handovers.",
    highlights: [
      "Direct-from-factory pricing with strict quality control",
      "Precision machine-pressed edge-banding for moisture protection",
      "Custom sizing for any apartment or independent house",
    ],
    images: [
      { src: kitchen25, alt: "Factory-finished modular kitchen", portrait: false },
      { src: kitchen26, alt: "Precision-built modular kitchen cabinets", portrait: false },
      { src: kitchen27, alt: "Modular kitchen with breakfast bar", portrait: false },
    ],
    seoTitle: "Modular Kitchen Manufacturers Thanjavur | Kolorstones",
    seoDescription:
      "Direct modular kitchen manufacturers in Thanjavur offering factory-finished cabinets, BWR ply, and turnkey installation.",
  },
  {
    slug: "low-budget-modular-kitchen-thanjavur",
    keyword: "low budget modular kitchen Thanjavur",
    badge: "Budget Friendly",
    title: "Low Budget Modular Kitchen in Thanjavur",
    description:
      "A smart, stylish kitchen doesn't have to be expensive. Our low budget modular kitchen packages in Thanjavur focus on essential storage, durable BWR ply, and clean laminate finishes that stay within your budget.",
    highlights: [
      "Cost-effective layouts without cutting corners on core plywood",
      "Smart mix of open shelves and closed base cabinets",
      "Transparent fixed-budget packages for 1BHK & 2BHK homes",
    ],
    images: [
      { src: kitchen28, alt: "Low budget modular kitchen in Thanjavur", portrait: false },
      { src: kitchen29, alt: "Simple and functional modular kitchen", portrait: false },
      { src: kitchen30, alt: "Compact budget-friendly kitchen", portrait: false },
    ],
    seoTitle: "Low Budget Modular Kitchen Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Get a durable low budget modular kitchen in Thanjavur with BWR waterproof ply and transparent pricing from Kolorstones.",
  },
  {
    slug: "l-shaped-modular-kitchen-thanjavur",
    keyword: "L shaped modular kitchen Thanjavur",
    badge: "Popular Layout",
    title: "L-Shaped Modular Kitchen in Thanjavur",
    description:
      "The L-shaped modular kitchen is Thanjavur's most versatile layout — maximizing corner space, keeping the work triangle effortless, and leaving room for a dining or breakfast counter.",
    highlights: [
      "Ideal for both compact apartments and spacious villas",
      "Smart corner carousel or magic-corner storage options",
      "Seamless flow between sink, hob, and refrigerator zones",
    ],
    images: [
      { src: kitchen31, alt: "L-shaped modular kitchen in Thanjavur", portrait: false },
      { src: kitchen1, alt: "Modern L-shaped kitchen with overhead storage", portrait: false },
      { src: kitchen3, alt: "L-shaped modular kitchen with chimney", portrait: false },
    ],
    seoTitle: "L Shaped Modular Kitchen Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom L-shaped modular kitchen in Thanjavur designed for maximum corner storage and smooth workflow by Kolorstones.",
  },
];

export function getKeywordSeo(slug: string): KeywordSeoEntry | undefined {
  return KEYWORD_SEO_PAGES.find((entry) => entry.slug === slug);
}
