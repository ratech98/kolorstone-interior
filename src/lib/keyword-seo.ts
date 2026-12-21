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
import kitchen32 from "@/assets/seo-gallery/kitchen32.jpeg";
import kitchen33 from "@/assets/seo-gallery/kitchen33.jpeg";
import kitchen34 from "@/assets/seo-gallery/kitchen34.jpeg";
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
import ceiling3 from "@/assets/seo-gallery/ceiling3.jpeg";
import dressing1 from "@/assets/seo-gallery/dressing1.jpeg";
import dressing2 from "@/assets/seo-gallery/dressing2.jpeg";
import wardrobe1 from "@/assets/seo-gallery/wardrobe1.png";
import wardrobe2 from "@/assets/seo-gallery/wardrobe2.png";
import wardrobe3 from "@/assets/seo-gallery/wardrobe3.png";
import wardrobe4 from "@/assets/seo-gallery/wardrobe4.png";
import tvunit1 from "@/assets/seo-gallery/tvunit1.png";
import tvunit2 from "@/assets/seo-gallery/tvunit2.png";
import tvunit3 from "@/assets/seo-gallery/tvunit3.png";
import tvunit4 from "@/assets/seo-gallery/tvunit4.png";
import pooja1 from "@/assets/seo-gallery/pooja1.jpeg";
import pooja2 from "@/assets/seo-gallery/pooja2.png";
import pooja3 from "@/assets/seo-gallery/pooja3.png";
import living1 from "@/assets/seo-gallery/living1.png";
import living2 from "@/assets/seo-gallery/living2.jpeg";
import living3 from "@/assets/seo-gallery/living3.jpeg";
import living4 from "@/assets/seo-gallery/living4.jpeg";
import crockery1 from "@/assets/seo-gallery/crockery1.jpeg";
import study4 from "@/assets/seo-gallery/study4.jpeg";
import wardrobe5 from "@/assets/seo-gallery/wardrobe5.png";
import wardrobe6 from "@/assets/seo-gallery/wardrobe6.png";
import tvunit5 from "@/assets/seo-gallery/tvunit5.png";
import tvunit6 from "@/assets/seo-gallery/tvunit6.png";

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
  {
    slug: "u-shaped-modular-kitchen-design",
    keyword: "U shaped modular kitchen design",
    badge: "Spacious Layout",
    title: "U-Shaped Modular Kitchen Design",
    description:
      "A U-shaped modular kitchen design wraps three walls with continuous counter space and abundant storage — ideal for families in Thanjavur who love cooking together.",
    highlights: [
      "Maximum countertop & base-cabinet storage on three sides",
      "Dedicated zones for prep, cooking, washing & tall pantry",
      "Smooth corner solutions with LeMans or magic-corner units",
    ],
    images: [
      { src: kitchen32, alt: "U-shaped modular kitchen design", portrait: false },
      { src: kitchen33, alt: "Spacious U-shaped kitchen with overhead cabinets", portrait: false },
      { src: kitchen34, alt: "Modern U-shaped kitchen layout", portrait: false },
    ],
    seoTitle: "U Shaped Modular Kitchen Design | Kolorstones Home Interiors",
    seoDescription:
      "Explore custom U-shaped modular kitchen designs with maximum storage and ergonomic workflow by Kolorstones Home Interiors.",
  },
  {
    slug: "parallel-modular-kitchen-thanjavur",
    keyword: "parallel modular kitchen Thanjavur",
    badge: "Galley Layout",
    title: "Parallel Modular Kitchen in Thanjavur",
    description:
      "Our parallel modular kitchen in Thanjavur pairs two facing counters for a highly efficient galley workflow — separating wet sink tasks from dry prep and cooking zones.",
    highlights: [
      "Efficient two-wall layout for narrow or long kitchen spaces",
      "Clear separation of wet and dry work zones",
      "Full-height tall units for oven, microwave & dry groceries",
    ],
    images: [
      { src: kitchen15, alt: "Parallel modular kitchen in Thanjavur", portrait: false },
      { src: kitchen18, alt: "Galley kitchen with tall storage", portrait: false },
      { src: kitchen20, alt: "Parallel kitchen with chimney and hob", portrait: false },
    ],
    seoTitle: "Parallel Modular Kitchen Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom parallel modular kitchen in Thanjavur designed for effortless wet and dry zone separation by Kolorstones.",
  },
  {
    slug: "straight-modular-kitchen-design",
    keyword: "straight modular kitchen design",
    badge: "Compact Living",
    title: "Straight Modular Kitchen Design",
    description:
      "Designed for studio apartments and compact homes, a straight modular kitchen design keeps everything — hob, sink, and storage — along one clean, streamlined wall.",
    highlights: [
      "Space-saving single-wall layout for compact homes",
      "Loft-to-floor cabinets for maximum vertical storage",
      "Clean, clutter-free aesthetic with handleless or G-profile shutters",
    ],
    images: [
      { src: kitchen28, alt: "Straight modular kitchen design", portrait: false },
      { src: kitchen29, alt: "Single-wall modular kitchen", portrait: false },
      { src: kitchen30, alt: "Compact straight kitchen layout", portrait: false },
    ],
    seoTitle: "Straight Modular Kitchen Design | Kolorstones Home Interiors",
    seoDescription:
      "Sleek straight modular kitchen designs for compact homes and apartments in Thanjavur by Kolorstones Home Interiors.",
  },
  {
    slug: "island-modular-kitchen-thanjavur",
    keyword: "island modular kitchen Thanjavur",
    badge: "Luxury Kitchens",
    title: "Island Modular Kitchen in Thanjavur",
    description:
      "Make your kitchen the social heart of your home with an island modular kitchen in Thanjavur — combining a central prep/breakfast counter with open-plan living.",
    highlights: [
      "Central island for prep, casual dining, or serving",
      "Pendant lighting & under-counter storage drawers",
      "Ideal for spacious villas and open-plan apartments",
    ],
    images: [
      { src: kitchen2, alt: "Island modular kitchen in Thanjavur", portrait: false },
      { src: kitchen11, alt: "Luxury island kitchen with breakfast seating", portrait: false },
      { src: kitchen17, alt: "Open-plan island modular kitchen", portrait: false },
    ],
    seoTitle: "Island Modular Kitchen Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom island modular kitchen in Thanjavur with breakfast counter, pendant lighting, and premium finishes by Kolorstones.",
  },
  {
    slug: "small-modular-kitchen-design-thanjavur",
    keyword: "small modular kitchen design Thanjavur",
    badge: "Smart Storage",
    title: "Small Modular Kitchen Design in Thanjavur",
    description:
      "Big functionality in a compact footprint. Our small modular kitchen design in Thanjavur uses tall pantry pull-outs, corner organizers, and light-reflecting finishes to make your kitchen feel open and airy.",
    highlights: [
      "Smart vertical storage up to the ceiling",
      "Slim bottle pull-outs & cutlery organizers for every inch",
      "Bright glossy & pastel laminates that open up small spaces",
    ],
    images: [
      { src: kitchen12, alt: "Small modular kitchen design in Thanjavur", portrait: false },
      { src: kitchen21, alt: "Compact kitchen with smart storage", portrait: false },
      { src: kitchen25, alt: "Space-saving modular kitchen", portrait: false },
    ],
    seoTitle: "Small Modular Kitchen Design Thanjavur | Kolorstones",
    seoDescription:
      "Maximize space with our small modular kitchen design in Thanjavur. Smart storage, BWR ply & custom 3D layouts by Kolorstones.",
  },
  {
    slug: "modular-kitchen-with-chimney-and-hob",
    keyword: "modular kitchen with chimney and hob",
    badge: "Appliance Ready",
    title: "Modular Kitchen with Chimney and Hob",
    description:
      "We design and execute your modular kitchen with chimney and hob seamlessly integrated — ensuring proper ducting, heat-resistant clearances, and concealed electrical points.",
    highlights: [
      "Pre-planned chimney ducting & concealed power sockets",
      "Built-in 3-burner or 4-burner hob cutout precision",
      "Clean, smoke-free cooking environment for Indian kitchens",
    ],
    images: [
      { src: kitchen3, alt: "Modular kitchen with chimney and hob", portrait: false },
      { src: kitchen10, alt: "Kitchen with integrated chimney and hob", portrait: false },
      { src: kitchen16, alt: "Modern hob and chimney setup", portrait: false },
    ],
    seoTitle: "Modular Kitchen with Chimney and Hob | Kolorstones Thanjavur",
    seoDescription:
      "Complete modular kitchen with chimney and hob integration in Thanjavur. Proper ducting, 3D layout & turnkey execution by Kolorstones.",
  },
  {
    slug: "modular-kitchen-cabinets-thanjavur",
    keyword: "modular kitchen cabinets Thanjavur",
    badge: "Custom Cabinetry",
    title: "Modular Kitchen Cabinets in Thanjavur",
    description:
      "Upgrade your kitchen with durable modular kitchen cabinets in Thanjavur crafted from BWR waterproof plywood, HDHMR, and scratch-resistant acrylic or laminate shutters.",
    highlights: [
      "Moisture-resistant BWR ply carcass for long life",
      "Soft-close hinges, fluted glass & profile shutters",
      "Custom cabinet heights tailored to your family's comfort",
    ],
    images: [
      { src: kitchen4, alt: "Modular kitchen cabinets in Thanjavur", portrait: false },
      { src: kitchen9, alt: "Glass-front modular kitchen cabinets", portrait: false },
      { src: kitchen23, alt: "Wood-finish kitchen cabinets", portrait: false },
    ],
    seoTitle: "Modular Kitchen Cabinets Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Durable modular kitchen cabinets in Thanjavur made with BWR waterproof ply and soft-close hardware by Kolorstones.",
  },
  {
    slug: "modular-kitchen-accessories-thanjavur",
    keyword: "modular kitchen accessories Thanjavur",
    badge: "Hardware & Organizers",
    title: "Modular Kitchen Accessories in Thanjavur",
    description:
      "From stainless-steel cutlery trays and wicker baskets to tall pantry pull-outs and corner carousels, we equip your kitchen with branded modular kitchen accessories in Thanjavur.",
    highlights: [
      "Tandem drawer boxes, bottle pull-outs & detergent racks",
      "Corner magic-corner & D-tray carousel units",
      "Branded soft-close channels built for heavy Indian cookware",
    ],
    images: [
      { src: kitchen6, alt: "Modular kitchen accessories and organizers", portrait: false },
      { src: kitchen14, alt: "Kitchen with built-in appliance & pantry accessories", portrait: false },
      { src: kitchen24, alt: "Sleek kitchen with organized drawers", portrait: false },
    ],
    seoTitle: "Modular Kitchen Accessories Thanjavur | Kolorstones",
    seoDescription:
      "Explore branded modular kitchen accessories in Thanjavur: tandem drawers, corner units, bottle pull-outs & tall pantries at Kolorstones.",
  },
  {
    slug: "kitchen-renovation-thanjavur",
    keyword: "kitchen renovation Thanjavur",
    badge: "Renovation",
    title: "Kitchen Renovation in Thanjavur",
    description:
      "Give your old kitchen a complete modern makeover with our kitchen renovation in Thanjavur — replacing worn-out carpentry with waterproof modular cabinets, fresh countertops, and improved lighting.",
    highlights: [
      "Dismantling, plumbing/electrical updates & new modular fit-out",
      "Minimal disruption with planned timeline & clean handover",
      "Upgrade to BWR ply, soft-close hardware & modern backsplash",
    ],
    images: [
      { src: kitchen5, alt: "Renovated modern kitchen in Thanjavur", portrait: false },
      { src: kitchen19, alt: "Kitchen makeover with new cabinets", portrait: false },
      { src: kitchen26, alt: "Bright renovated modular kitchen", portrait: false },
    ],
    seoTitle: "Kitchen Renovation in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Transform your old kitchen with expert kitchen renovation in Thanjavur. Complete dismantling, 3D design & modular installation by Kolorstones.",
  },
  {
    slug: "kitchen-interior-designers-thanjavur",
    keyword: "kitchen interior designers Thanjavur",
    badge: "Kitchen Experts",
    title: "Kitchen Interior Designers in Thanjavur",
    description:
      "Our kitchen interior designers in Thanjavur blend ergonomics, ventilation, lighting, and durable materials to create kitchens that are a joy to cook in every day.",
    highlights: [
      "End-to-end 3D kitchen design, material selection & execution",
      "Coordination of granite/quartz, tiles, plumbing & electrical",
      "Backed by 10-year warranty on modular woodwork",
    ],
    images: [
      { src: kitchen7, alt: "Kitchen interior designers in Thanjavur", portrait: false },
      { src: kitchen8, alt: "Modern kitchen interior with dining view", portrait: false },
      { src: kitchen22, alt: "Custom kitchen interior by Kolorstones", portrait: false },
    ],
    seoTitle: "Kitchen Interior Designers Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Hire experienced kitchen interior designers in Thanjavur for custom 3D layouts, modular cabinets, and turnkey execution.",
  },
  {
    slug: "bedroom-interior-design-thanjavur",
    keyword: "bedroom interior design Thanjavur",
    badge: "Bedroom Suites",
    title: "Bedroom Interior Design in Thanjavur",
    description:
      "Create a calm, restful sanctuary with our bedroom interior design in Thanjavur — combining upholstered headboards, floor-to-ceiling wardrobes, warm cove lighting, and custom study or dressing nooks.",
    highlights: [
      "Master, guest & kids bedroom layouts tailored to your room size",
      "Integrated wardrobe, dressing mirror & bedside storage",
      "Soft ambient lighting & acoustic-friendly wall paneling",
    ],
    images: [
      { src: bedroom8, alt: "Master bedroom interior design in Thanjavur", portrait: true },
      { src: bedroom5, alt: "Modern bedroom with headboard & lighting", portrait: false },
      { src: bedroom9, alt: "Contemporary bedroom suite", portrait: false },
    ],
    seoTitle: "Bedroom Interior Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom bedroom interior design in Thanjavur with wardrobes, false ceilings, and cozy lighting by Kolorstones Home Interiors.",
  },
  {
    slug: "wardrobe-designers-in-thanjavur",
    keyword: "wardrobe designers in Thanjavur",
    badge: "Custom Wardrobes",
    title: "Wardrobe Designers in Thanjavur",
    description:
      "Our wardrobe designers in Thanjavur craft floor-to-ceiling hinged, sliding, and walk-in wardrobes with loft storage, internal organizers, and mirror or fluted-glass shutters.",
    highlights: [
      "Custom internal layouts with hanging rods, drawers & locker units",
      "Hinged, sliding & corner-L wardrobe configurations",
      "BWR ply & HDHMR shutters in matte, gloss, or woodgrain",
    ],
    images: [
      { src: wardrobe1, alt: "Custom wardrobe design in Thanjavur", portrait: false },
      { src: wardrobe2, alt: "Floor-to-ceiling modular wardrobe", portrait: false },
      { src: wardrobe3, alt: "Modern wardrobe with loft storage", portrait: false },
    ],
    seoTitle: "Wardrobe Designers in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Hire expert wardrobe designers in Thanjavur for custom hinged, sliding, and loft wardrobes by Kolorstones.",
  },
  {
    slug: "sliding-wardrobe-thanjavur",
    keyword: "sliding wardrobe Thanjavur",
    badge: "Space Saving",
    title: "Sliding Wardrobe in Thanjavur",
    description:
      "Save floor space in compact bedrooms with a sleek sliding wardrobe in Thanjavur — engineered with heavy-duty soft-close tracks, full-length mirrors, and seamless loft shutters.",
    highlights: [
      "Zero door-swing clearance needed for tight bedroom walkways",
      "Smooth, silent soft-close sliding channels",
      "Laminate, lacquered glass & mirror shutter combinations",
    ],
    images: [
      { src: wardrobe4, alt: "Sliding wardrobe in Thanjavur", portrait: false },
      { src: bedroom3, alt: "Bedroom with space-saving wardrobe", portrait: false },
      { src: bedroom6, alt: "Modern wardrobe with mirror shutter", portrait: false },
    ],
    seoTitle: "Sliding Wardrobe in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom sliding wardrobe in Thanjavur with soft-close tracks, mirror shutters, and loft storage by Kolorstones.",
  },
  {
    slug: "modular-wardrobe-price-thanjavur",
    keyword: "modular wardrobe price Thanjavur",
    badge: "Transparent Pricing",
    title: "Modular Wardrobe Price in Thanjavur",
    description:
      "Get a clear modular wardrobe price in Thanjavur based on your exact wall dimensions, shutter finish, and internal accessories — with itemized quotes and zero hidden costs.",
    highlights: [
      "Clear per-sq-ft pricing for 2-door, 3-door & 4-door wardrobes",
      "Flexible options across laminate, acrylic & glass finishes",
      "Free measurement and 3D wardrobe elevation in Thanjavur",
    ],
    images: [
      { src: wardrobe2, alt: "Modular wardrobe pricing example", portrait: false },
      { src: wardrobe4, alt: "4-door modular wardrobe with loft", portrait: false },
      { src: bedroom10, alt: "Custom bedroom wardrobe unit", portrait: false },
    ],
    seoTitle: "Modular Wardrobe Price Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Check transparent modular wardrobe price in Thanjavur. Get a free 3D design and itemized quote from Kolorstones.",
  },
  {
    slug: "tv-unit-designers-thanjavur",
    keyword: "TV unit designers Thanjavur",
    badge: "Living Room Focal",
    title: "TV Unit Designers in Thanjavur",
    description:
      "Make your living room stand out with our TV unit designers in Thanjavur — featuring fluted wood panels, marble-finish backdrops, concealed wiring, and floating console storage.",
    highlights: [
      "Concealed cable management for set-top boxes & soundbars",
      "Fluted panels, backlit marble & open display niches",
      "Custom-sized for 43-inch to 75-inch+ smart TVs",
    ],
    images: [
      { src: tvunit1, alt: "Modern TV unit design in Thanjavur", portrait: false },
      { src: tvunit2, alt: "Fluted panel TV unit with cove lighting", portrait: false },
      { src: tvunit3, alt: "Floating TV console and display shelves", portrait: false },
    ],
    seoTitle: "TV Unit Designers Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom TV unit designers in Thanjavur for modern living rooms. Fluted panels, concealed wiring & 3D design by Kolorstones.",
  },
  {
    slug: "false-ceiling-work-in-thanjavur",
    keyword: "false ceiling work in Thanjavur",
    badge: "Ceiling & Lighting",
    title: "False Ceiling Work in Thanjavur",
    description:
      "Transform your rooms from above with precision false ceiling work in Thanjavur — combining clean gypsum levels, warm LED cove lighting, recessed spotlights, and fan/chandelier points.",
    highlights: [
      "Saint-Gobain gypsum boards & rust-proof GI framing",
      "Warm cove lighting, profile strips & recessed downlights",
      "Clean, crack-free finish with complete electrical coordination",
    ],
    images: [
      { src: ceiling1, alt: "False ceiling work in Thanjavur", portrait: true },
      { src: ceiling2, alt: "Living room false ceiling with cove lights", portrait: false },
      { src: ceiling3, alt: "Modern gypsum false ceiling design", portrait: false },
    ],
    seoTitle: "False Ceiling Work in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Expert false ceiling work in Thanjavur with gypsum boards, LED cove lighting, and turnkey execution by Kolorstones.",
  },
  {
    slug: "gypsum-false-ceiling-thanjavur",
    keyword: "gypsum false ceiling Thanjavur",
    badge: "Gypsum Specialists",
    title: "Gypsum False Ceiling in Thanjavur",
    description:
      "Our gypsum false ceiling in Thanjavur delivers smooth, seamless surfaces, thermal comfort, and concealed wiring for living rooms, bedrooms, and commercial spaces.",
    highlights: [
      "Branded gypsum boards for durability and smooth paint finish",
      "Custom single-step, multi-level & peripheral cove designs",
      "Fast installation with minimal mess and clean handover",
    ],
    images: [
      { src: ceiling2, alt: "Gypsum false ceiling in Thanjavur", portrait: false },
      { src: ceiling3, alt: "Gypsum ceiling with recessed spotlights", portrait: false },
      { src: tvunit4, alt: "Living room with gypsum ceiling & TV unit", portrait: false },
    ],
    seoTitle: "Gypsum False Ceiling Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Durable gypsum false ceiling in Thanjavur with warm cove lighting and clean finishing by Kolorstones Home Interiors.",
  },
  {
    slug: "pooja-room-design-thanjavur",
    keyword: "pooja room design Thanjavur",
    badge: "Sacred Spaces",
    title: "Pooja Room Design in Thanjavur",
    description:
      "Honor tradition with a serene pooja room design in Thanjavur — crafted with CNC jaali doors, warm backlit Om panels, brass bell accents, and concealed drawers for pooja essentials.",
    highlights: [
      "Custom mandir units for dedicated rooms or living-room niches",
      "CNC-cut jaali shutters, teak/walnut veneers & warm backlighting",
      "Drawers and cabinets for lamps, incense & pooja items",
    ],
    images: [
      { src: pooja1, alt: "Pooja room design in Thanjavur", portrait: false },
      { src: pooja2, alt: "Wooden mandir unit with CNC jaali", portrait: false },
      { src: pooja3, alt: "Modern pooja cabinet with warm lighting", portrait: false },
    ],
    seoTitle: "Pooja Room Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Traditional and modern pooja room design in Thanjavur with CNC jaali doors, warm lighting & custom storage by Kolorstones.",
  },
  {
    slug: "living-room-interior-thanjavur",
    keyword: "living room interior Thanjavur",
    badge: "Living Spaces",
    title: "Living Room Interior in Thanjavur",
    description:
      "Welcome guests into a thoughtfully planned living room interior in Thanjavur — uniting custom TV walls, decorative partitions, false ceilings, and comfortable seating layouts.",
    highlights: [
      "Coordinated TV unit, crockery display & foyer partition",
      "Layered ambient, task & accent lighting",
      "Balanced color palettes suited for natural daylight",
    ],
    images: [
      { src: living1, alt: "Living room interior in Thanjavur", portrait: false },
      { src: living2, alt: "Living room with crockery & partition unit", portrait: false },
      { src: living3, alt: "Spacious modern living room interior", portrait: false },
    ],
    seoTitle: "Living Room Interior Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Design a welcoming living room interior in Thanjavur with custom TV units, partitions, and false ceilings by Kolorstones.",
  },
  {
    slug: "dining-room-interior-design-thanjavur",
    keyword: "dining room interior design Thanjavur",
    badge: "Dining & Crockery",
    title: "Dining Room Interior Design in Thanjavur",
    description:
      "Bring family meals together with our dining room interior design in Thanjavur — featuring custom crockery units, breakfast counters, pendant lighting, and seamless kitchen connectivity.",
    highlights: [
      "Glass-front crockery units with warm internal LED strips",
      "Stylish partitions separating dining and living zones",
      "Coordinated chandelier & false ceiling accents",
    ],
    images: [
      { src: dining1, alt: "Dining room interior design in Thanjavur", portrait: false },
      { src: dining2, alt: "Modern dining area with crockery unit", portrait: false },
      { src: dining3, alt: "Family dining space with pendant light", portrait: false },
    ],
    seoTitle: "Dining Room Interior Design Thanjavur | Kolorstones",
    seoDescription:
      "Custom dining room interior design in Thanjavur with crockery units, partitions, and ambient lighting by Kolorstones.",
  },
  {
    slug: "kids-room-interior-thanjavur",
    keyword: "kids room interior Thanjavur",
    badge: "Kids & Study",
    title: "Kids Room Interior in Thanjavur",
    description:
      "Design a cheerful, adaptable kids room interior in Thanjavur with built-in study desks, bookcases, playful wardrobes, and safe rounded-edge furniture that grows with your child.",
    highlights: [
      "Integrated study table, bookshelf & toy storage",
      "Child-safe rounded edges and non-toxic finishes",
      "Bright, easy-to-clean laminates built for everyday use",
    ],
    images: [
      { src: bedroom4, alt: "Kids room interior in Thanjavur", portrait: false },
      { src: bedroom12, alt: "Kids bedroom with study desk", portrait: false },
      { src: study4, alt: "Custom study & wardrobe unit", portrait: false },
    ],
    seoTitle: "Kids Room Interior Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom kids room interior in Thanjavur with study desks, wardrobes, and safe finishes by Kolorstones Home Interiors.",
  },
  {
    slug: "crockery-unit-design-thanjavur",
    keyword: "crockery unit design Thanjavur",
    badge: "Dining Storage",
    title: "Crockery Unit Design in Thanjavur",
    description:
      "Showcase your tableware with a custom crockery unit design in Thanjavur — featuring tinted glass shutters, warm internal LED strip lighting, and deep base drawers for servingware.",
    highlights: [
      "Fluted or clear glass shutters with aluminium profiles",
      "Warm concealed LED lighting for an elegant display",
      "Deep lower drawers for dinner sets & appliances",
    ],
    images: [
      { src: crockery1, alt: "Crockery unit design in Thanjavur", portrait: false },
      { src: dining2, alt: "Dining room with custom crockery cabinet", portrait: false },
      { src: living2, alt: "Living-dining crockery display unit", portrait: false },
    ],
    seoTitle: "Crockery Unit Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom crockery unit design in Thanjavur with glass shutters, LED lighting, and deep storage by Kolorstones.",
  },
  {
    slug: "study-room-interior-design-thanjavur",
    keyword: "study room interior design Thanjavur",
    badge: "Study & Work",
    title: "Study Room Interior Design in Thanjavur",
    description:
      "Boost focus and organization with our study room interior design in Thanjavur — combining ergonomic L-shaped desks, overhead bookshelves, concealed cable trays, and glare-free task lighting.",
    highlights: [
      "Custom-width study desks with drawer & cabinet storage",
      "Overhead bookshelves & glass-front display cabinets",
      "Concealed power sockets and task lighting",
    ],
    images: [
      { src: study4, alt: "Study room interior design in Thanjavur", portrait: false },
      { src: bedroom12, alt: "Bedroom study corner with wardrobe", portrait: false },
      { src: wardrobe5, alt: "Compact study and storage unit", portrait: false },
    ],
    seoTitle: "Study Room Interior Design Thanjavur | Kolorstones",
    seoDescription:
      "Ergonomic study room interior design in Thanjavur with custom desks, bookshelves, and lighting by Kolorstones.",
  },
  {
    slug: "home-office-interior-thanjavur",
    keyword: "home office interior Thanjavur",
    badge: "Work From Home",
    title: "Home Office Interior in Thanjavur",
    description:
      "Work comfortably from home with a dedicated home office interior in Thanjavur — designed for video-call-ready backdrops, quiet acoustics, and clutter-free document storage.",
    highlights: [
      "Ergonomic desk depth for dual monitors & accessories",
      "Clean, professional backdrop with warm accent lighting",
      "Lockable file drawers and overhead storage",
    ],
    images: [
      { src: study4, alt: "Home office interior in Thanjavur", portrait: false },
      { src: tvunit5, alt: "Modern home workspace wall", portrait: false },
      { src: bedroom11, alt: "Compact home office setup", portrait: false },
    ],
    seoTitle: "Home Office Interior Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom home office interior in Thanjavur with ergonomic desks, storage cabinets, and clean lighting by Kolorstones.",
  },
  {
    slug: "wall-paneling-thanjavur",
    keyword: "wall paneling Thanjavur",
    badge: "Wall Finishes",
    title: "Wall Paneling in Thanjavur",
    description:
      "Add warmth and texture to your interiors with custom wall paneling in Thanjavur — from fluted wooden slats and marble-finish PVC/WPC panels to upholstered bedroom accent walls.",
    highlights: [
      "Fluted WPC, charcoal louvers & veneer wall paneling",
      "Backlit marble-finish TV & headboard accent walls",
      "Moisture-resistant, low-maintenance finishes",
    ],
    images: [
      { src: tvunit2, alt: "Fluted wall paneling in Thanjavur", portrait: false },
      { src: tvunit6, alt: "Wood and marble wall paneling", portrait: false },
      { src: bedroom8, alt: "Bedroom chevron wall paneling", portrait: true },
    ],
    seoTitle: "Wall Paneling in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Designer wall paneling in Thanjavur including fluted louvers, WPC panels, and backlit accent walls by Kolorstones.",
  },
  {
    slug: "wooden-furniture-thanjavur",
    keyword: "wooden furniture Thanjavur",
    badge: "Custom Woodwork",
    title: "Wooden Furniture in Thanjavur",
    description:
      "Get custom-built wooden furniture in Thanjavur crafted to fit your exact room proportions — from solid wood beds and dining tables to modular consoles and pooja mandirs.",
    highlights: [
      "Custom dimensions tailored to your home layout",
      "Seasoned wood, BWR ply & natural veneer finishes",
      "Built for long-term durability in Tamil Nadu climate",
    ],
    images: [
      { src: dining1, alt: "Custom wooden dining furniture in Thanjavur", portrait: false },
      { src: pooja1, alt: "Wooden pooja mandir furniture", portrait: false },
      { src: tvunit4, alt: "Wooden TV console furniture", portrait: false },
    ],
    seoTitle: "Wooden Furniture in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom wooden furniture in Thanjavur crafted for bedrooms, dining rooms, living rooms, and pooja spaces by Kolorstones.",
  },
  {
    slug: "custom-furniture-makers-thanjavur",
    keyword: "custom furniture makers Thanjavur",
    badge: "Bespoke Craft",
    title: "Custom Furniture Makers in Thanjavur",
    description:
      "As experienced custom furniture makers in Thanjavur, we build one-of-a-kind beds, wardrobes, study desks, crockery units, and consoles that match your interior theme.",
    highlights: [
      "Made-to-order furniture with 3D approval before production",
      "Choice of laminates, veneers, PU & fluted glass",
      "Precision joinery and branded soft-close hardware",
    ],
    images: [
      { src: wardrobe6, alt: "Custom-made wardrobe in Thanjavur", portrait: false },
      { src: dressing1, alt: "Custom vanity and mirror unit", portrait: true },
      { src: tvunit3, alt: "Bespoke living room console", portrait: false },
    ],
    seoTitle: "Custom Furniture Makers Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Trusted custom furniture makers in Thanjavur for made-to-order wardrobes, beds, TV units, and study desks.",
  },
  {
    slug: "carpenters-in-thanjavur",
    keyword: "carpenters in Thanjavur",
    badge: "Skilled Execution",
    title: "Skilled Carpenters in Thanjavur",
    description:
      "Looking for reliable carpenters in Thanjavur? Our in-house carpentry and modular installation team delivers clean, plumb, and on-time woodwork backed by 3D drawings and site supervision.",
    highlights: [
      "Trained carpentry teams supervised by site engineers",
      "Precision cutting, edge-banding & hardware alignment",
      "Clean site handover with zero leftover mess",
    ],
    images: [
      { src: kitchen1, alt: "Precision carpentry for modular kitchen", portrait: false },
      { src: wardrobe1, alt: "Custom carpentry wardrobe in Thanjavur", portrait: false },
      { src: pooja2, alt: "Detailed woodwork for pooja unit", portrait: false },
    ],
    seoTitle: "Carpenters in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Hire skilled carpenters in Thanjavur for modular kitchens, wardrobes, TV units, and custom woodwork with Kolorstones.",
  },
  {
    slug: "shoe-rack-design-thanjavur",
    keyword: "shoe rack design Thanjavur",
    badge: "Entryway Storage",
    title: "Shoe Rack Design in Thanjavur",
    description:
      "Keep your entrance neat and welcoming with a custom shoe rack design in Thanjavur — featuring ventilated shutters, cushioned seating benches, and concealed key/umbrella drawers.",
    highlights: [
      "Ventilated louver or slim tilt-out shoe compartments",
      "Optional cushioned bench for comfortable seating",
      "Compact depth that fits narrow foyers and corridors",
    ],
    images: [
      { src: living1, alt: "Entryway shoe rack and partition design", portrait: false },
      { src: living4, alt: "Foyer storage and living entrance", portrait: false },
      { src: wardrobe5, alt: "Compact entryway cabinet", portrait: false },
    ],
    seoTitle: "Shoe Rack Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom shoe rack design in Thanjavur with seating bench and ventilated storage for foyers and entrances by Kolorstones.",
  },
  {
    slug: "foyer-and-entrance-interior-thanjavur",
    keyword: "foyer and entrance interior Thanjavur",
    badge: "First Impressions",
    title: "Foyer and Entrance Interior in Thanjavur",
    description:
      "Set the tone for your entire home with a welcoming foyer and entrance interior in Thanjavur — combining decorative partitions, console tables, mirrors, and warm spotlighting.",
    highlights: [
      "Decorative jaali or fluted-glass privacy partitions",
      "Integrated shoe cabinet, console & statement mirror",
      "Warm welcome lighting for an inviting entrance",
    ],
    images: [
      { src: living2, alt: "Foyer and entrance interior in Thanjavur", portrait: false },
      { src: living4, alt: "Entrance partition and living view", portrait: false },
      { src: dressing2, alt: "Backlit entrance mirror and console", portrait: true },
    ],
    seoTitle: "Foyer and Entrance Interior Thanjavur | Kolorstones",
    seoDescription:
      "Design a welcoming foyer and entrance interior in Thanjavur with partitions, shoe racks, and lighting by Kolorstones.",
  },
  {
    slug: "1bhk-interior-design-thanjavur",
    keyword: "1BHK interior design Thanjavur",
    badge: "1BHK Packages",
    title: "1BHK Interior Design in Thanjavur",
    description:
      "Maximize every square foot of your compact home with our 1BHK interior design in Thanjavur — combining a space-saving modular kitchen, sliding wardrobe, TV console, and bright finishes.",
    highlights: [
      "Complete 1BHK package covering kitchen, bedroom & living",
      "Smart vertical storage & multipurpose furniture",
      "Budget-friendly transparent pricing with fast handover",
    ],
    images: [
      { src: kitchen12, alt: "Compact 1BHK modular kitchen in Thanjavur", portrait: false },
      { src: bedroom3, alt: "1BHK bedroom with sliding wardrobe", portrait: false },
      { src: tvunit1, alt: "Compact living room TV unit", portrait: false },
    ],
    seoTitle: "1BHK Interior Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Smart, budget-friendly 1BHK interior design in Thanjavur with modular kitchen, wardrobe & living room setup by Kolorstones.",
  },
  {
    slug: "2bhk-interior-design-thanjavur",
    keyword: "2BHK interior design Thanjavur",
    badge: "2BHK Packages",
    title: "2BHK Interior Design in Thanjavur",
    description:
      "Our 2BHK interior design in Thanjavur gives families a cohesive, clutter-free home — with an ergonomic modular kitchen, two custom bedroom wardrobes, TV unit, pooja mandir, and false ceiling.",
    highlights: [
      "End-to-end design for kitchen, 2 bedrooms, living & dining",
      "Coordinated color palette and BWR waterproof plywood",
      "Clear 45-day execution timeline with site supervision",
    ],
    images: [
      { src: living1, alt: "2BHK living room interior in Thanjavur", portrait: false },
      { src: kitchen1, alt: "2BHK L-shaped modular kitchen", portrait: false },
      { src: bedroom5, alt: "2BHK master bedroom interior", portrait: false },
    ],
    seoTitle: "2BHK Interior Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Complete 2BHK interior design in Thanjavur covering modular kitchen, wardrobes, TV unit, and false ceiling by Kolorstones.",
  },
  {
    slug: "3bhk-interior-design-thanjavur",
    keyword: "3BHK interior design Thanjavur",
    badge: "3BHK Packages",
    title: "3BHK Interior Design in Thanjavur",
    description:
      "Elevate your spacious apartment or independent home with our 3BHK interior design in Thanjavur — featuring three bespoke bedrooms, an island or L-shaped kitchen, crockery unit, and ambient false ceilings.",
    highlights: [
      "Master suite, guest bedroom & kids/study room customization",
      "Dedicated dining crockery unit, pooja room & foyer styling",
      "10-year warranty on modular woodwork and branded hardware",
    ],
    images: [
      { src: bedroom8, alt: "3BHK master bedroom suite in Thanjavur", portrait: true },
      { src: kitchen11, alt: "3BHK spacious modular kitchen", portrait: false },
      { src: dining1, alt: "3BHK dining and living space", portrait: false },
    ],
    seoTitle: "3BHK Interior Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Luxury and functional 3BHK interior design in Thanjavur tailored for families by Kolorstones Home Interiors.",
  },
  {
    slug: "villa-interior-designers-thanjavur",
    keyword: "villa interior designers Thanjavur",
    badge: "Luxury Villas",
    title: "Villa Interior Designers in Thanjavur",
    description:
      "Our villa interior designers in Thanjavur craft bespoke, architectural interiors for duplexes and independent villas — uniting double-height living spaces, island kitchens, walk-in wardrobes, and traditional pooja rooms.",
    highlights: [
      "Custom 3D concepts for duplexes & independent villas",
      "Premium veneers, fluted paneling, quartz & ambient lighting",
      "Dedicated project management from civil tweaks to handover",
    ],
    images: [
      { src: ceiling1, alt: "Villa false ceiling with cove lighting", portrait: true },
      { src: kitchen2, alt: "Villa island modular kitchen", portrait: false },
      { src: living3, alt: "Spacious villa living room interior", portrait: false },
    ],
    seoTitle: "Villa Interior Designers Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Experienced villa interior designers in Thanjavur for duplexes and independent homes. Custom 3D design & turnkey execution.",
  },
  {
    slug: "apartment-interior-designers-thanjavur",
    keyword: "apartment interior designers Thanjavur",
    badge: "Apartment Experts",
    title: "Apartment Interior Designers in Thanjavur",
    description:
      "Working within society guidelines and compact layouts, our apartment interior designers in Thanjavur deliver noise-free factory-finished installations, smart storage, and airy modern aesthetics.",
    highlights: [
      "Pre-fabricated modular units for fast, clean apartment fit-out",
      "Space-saving sliding wardrobes & utility-balcony storage",
      "Strict adherence to apartment association work hours",
    ],
    images: [
      { src: interior1, alt: "Apartment living and dining interior", portrait: false },
      { src: kitchen10, alt: "Apartment modular kitchen", portrait: false },
      { src: bedroom6, alt: "Apartment bedroom with wardrobe", portrait: false },
    ],
    seoTitle: "Apartment Interior Designers Thanjavur | Kolorstones",
    seoDescription:
      "Trusted apartment interior designers in Thanjavur for 1BHK, 2BHK, and 3BHK flats with fast, clean modular installation.",
  },
  {
    slug: "full-home-interior-thanjavur",
    keyword: "full home interior Thanjavur",
    badge: "Complete Home",
    title: "Full Home Interior in Thanjavur",
    description:
      "Get a cohesive, move-in-ready home with our full home interior in Thanjavur — covering living, dining, kitchen, bedrooms, pooja room, false ceiling, and painting under one transparent contract.",
    highlights: [
      "Unified design language across every room in your home",
      "Single-window execution for woodwork, ceiling & lighting",
      "Itemized quotation with milestone-based payment schedule",
    ],
    images: [
      { src: living2, alt: "Full home living and dining interior", portrait: false },
      { src: kitchen5, alt: "Full home modular kitchen", portrait: false },
      { src: bedroom9, alt: "Full home bedroom design", portrait: false },
    ],
    seoTitle: "Full Home Interior in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Complete full home interior in Thanjavur from 3D concept to final handover. Transparent pricing & 10-year warranty by Kolorstones.",
  },
  {
    slug: "turnkey-interior-contractors-thanjavur",
    keyword: "turnkey interior contractors Thanjavur",
    badge: "Turnkey Execution",
    title: "Turnkey Interior Contractors in Thanjavur",
    description:
      "As turnkey interior contractors in Thanjavur, we take complete responsibility for design, material procurement, carpentry, electrical, false ceiling, and final deep cleaning — so you simply walk in.",
    highlights: [
      "Zero contractor coordination headaches for homeowners",
      "Weekly photo/video progress updates from the site",
      "Guaranteed quality checks before final key handover",
    ],
    images: [
      { src: tvunit4, alt: "Turnkey living room execution in Thanjavur", portrait: false },
      { src: kitchen16, alt: "Turnkey modular kitchen installation", portrait: false },
      { src: wardrobe4, alt: "Turnkey wardrobe installation", portrait: false },
    ],
    seoTitle: "Turnkey Interior Contractors Thanjavur | Kolorstones",
    seoDescription:
      "Reliable turnkey interior contractors in Thanjavur handling 3D design, woodwork, ceiling, electrical & handover under one roof.",
  },
  {
    slug: "new-house-interior-design-thanjavur",
    keyword: "new house interior design Thanjavur",
    badge: "New Home",
    title: "New House Interior Design in Thanjavur",
    description:
      "Just got the keys to your new home? Our new house interior design in Thanjavur helps you plan electrical points, false ceilings, modular kitchens, and wardrobes before you move in.",
    highlights: [
      "Ideal to start during plastering/tiling or right after handover",
      "Vastu-friendly pooja room & kitchen placement support",
      "Move-in-ready execution aligned with your housewarming date",
    ],
    images: [
      { src: pooja1, alt: "New house pooja room interior in Thanjavur", portrait: false },
      { src: kitchen19, alt: "New house modular kitchen", portrait: false },
      { src: bedroom11, alt: "New house master bedroom", portrait: false },
    ],
    seoTitle: "New House Interior Design Thanjavur | Kolorstones",
    seoDescription:
      "Planning new house interior design in Thanjavur? Book a free site visit and 3D consultation with Kolorstones Home Interiors.",
  },
  {
    slug: "home-renovation-thanjavur",
    keyword: "home renovation Thanjavur",
    badge: "Makeover",
    title: "Home Renovation in Thanjavur",
    description:
      "Breathe new life into your existing property with our home renovation in Thanjavur — upgrading outdated kitchens, worn-out wardrobes, ceilings, and wall finishes into a fresh, modern home.",
    highlights: [
      "Dismantling of old woodwork & civil/electrical upgrades",
      "Modern BWR ply modular replacements & fresh wall paneling",
      "Phased execution to minimize disruption for your family",
    ],
    images: [
      { src: kitchen5, alt: "Renovated kitchen interior in Thanjavur", portrait: false },
      { src: tvunit2, alt: "Renovated living room TV wall", portrait: false },
      { src: bedroom7, alt: "Renovated bedroom interior", portrait: false },
    ],
    seoTitle: "Home Renovation in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Complete home renovation in Thanjavur for kitchens, bedrooms, living rooms, and false ceilings by Kolorstones.",
  },
  {
    slug: "office-interior-designers-thanjavur",
    keyword: "office interior designers Thanjavur",
    badge: "Commercial",
    title: "Office Interior Designers in Thanjavur",
    description:
      "Create a productive, brand-forward workspace with our office interior designers in Thanjavur — designing reception desks, workstations, conference rooms, and acoustic partitions.",
    highlights: [
      "Ergonomic workstations, executive cabins & reception areas",
      "Concealed data/power cabling & glare-free office lighting",
      "Fast commercial execution to get your team operational",
    ],
    images: [
      { src: study4, alt: "Modern office workstation interior in Thanjavur", portrait: false },
      { src: tvunit5, alt: "Executive cabin & display wall", portrait: false },
      { src: ceiling2, alt: "Commercial false ceiling & lighting", portrait: false },
    ],
    seoTitle: "Office Interior Designers Thanjavur | Kolorstones",
    seoDescription:
      "Professional office interior designers in Thanjavur for workstations, cabins, reception areas, and commercial spaces.",
  },
  {
    slug: "shop-interior-designers-thanjavur",
    keyword: "shop interior designers Thanjavur",
    badge: "Retail Spaces",
    title: "Shop Interior Designers in Thanjavur",
    description:
      "Attract more walk-in customers with our shop interior designers in Thanjavur — crafting smart display shelving, billing counters, signage walls, and bright, inviting lighting.",
    highlights: [
      "Custom product display racks & glass showcase units",
      "Functional cash counter & back-office storage",
      "Fast commercial turnaround to minimize shop downtime",
    ],
    images: [
      { src: crockery1, alt: "Retail glass display unit in Thanjavur", portrait: false },
      { src: living1, alt: "Bright commercial interior layout", portrait: false },
      { src: ceiling2, alt: "Commercial false ceiling lighting", portrait: false },
    ],
    seoTitle: "Shop Interior Designers Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Custom shop interior designers in Thanjavur for retail displays, billing counters, and lighting by Kolorstones.",
  },
  {
    slug: "showroom-interior-design-thanjavur",
    keyword: "showroom interior design Thanjavur",
    badge: "Showrooms",
    title: "Showroom Interior Design in Thanjavur",
    description:
      "Showcase your brand at its best with our showroom interior design in Thanjavur — uniting high-impact feature walls, spotlighting, customer lounge seating, and modular display bays.",
    highlights: [
      "Brand-aligned color palette, signage & reception desk",
      "Focused track & cove lighting to highlight merchandise",
      "Durable commercial-grade flooring and wall paneling",
    ],
    images: [
      { src: tvunit4, alt: "Showroom feature wall and display", portrait: false },
      { src: living3, alt: "Customer lounge and showroom space", portrait: false },
      { src: ceiling1, alt: "Showroom designer ceiling lighting", portrait: true },
    ],
    seoTitle: "Showroom Interior Design Thanjavur | Kolorstones",
    seoDescription:
      "Impactful showroom interior design in Thanjavur with custom display bays, lighting, and reception areas by Kolorstones.",
  },
  {
    slug: "clinic-interior-design-thanjavur",
    keyword: "clinic interior design Thanjavur",
    badge: "Healthcare",
    title: "Clinic Interior Design in Thanjavur",
    description:
      "Create a calm, hygienic environment for patients with our clinic interior design in Thanjavur — featuring clean reception desks, comfortable waiting areas, and easy-to-sanitize consultation rooms.",
    highlights: [
      "Hygienic, wipe-clean laminate & non-porous surfaces",
      "Efficient patient flow from reception to consultation",
      "Soothing lighting and acoustic privacy for cabins",
    ],
    images: [
      { src: study4, alt: "Clinic consultation desk and storage", portrait: false },
      { src: living2, alt: "Clean reception and waiting area", portrait: false },
      { src: wardrobe5, alt: "Medical storage cabinetry", portrait: false },
    ],
    seoTitle: "Clinic Interior Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Hygienic, calming clinic interior design in Thanjavur for dental, medical, and diagnostic centers by Kolorstones.",
  },
  {
    slug: "restaurant-and-cafe-interior-thanjavur",
    keyword: "restaurant and cafe interior Thanjavur",
    badge: "Hospitality",
    title: "Restaurant & Cafe Interior in Thanjavur",
    description:
      "Turn first-time visitors into regulars with our restaurant and cafe interior in Thanjavur — blending warm pendant lighting, Instagram-worthy accent walls, and durable, easy-to-clean dining zones.",
    highlights: [
      "Cozy booth seating, pendant lights & warm wood accents",
      "Efficient service counter & kitchen pass-through layout",
      "Durable commercial finishes built for high footfall",
    ],
    images: [
      { src: dining3, alt: "Cafe and restaurant dining interior", portrait: false },
      { src: kitchen2, alt: "Open kitchen and service counter", portrait: false },
      { src: dining1, alt: "Modern dining seating layout", portrait: false },
    ],
    seoTitle: "Restaurant and Cafe Interior Thanjavur | Kolorstones",
    seoDescription:
      "Creative restaurant and cafe interior in Thanjavur with custom seating, lighting, and service counters by Kolorstones.",
  },
  {
    slug: "interior-design-packages-thanjavur",
    keyword: "interior design packages Thanjavur",
    badge: "All-In-One",
    title: "Interior Design Packages in Thanjavur",
    description:
      "Choose from flexible interior design packages in Thanjavur tailored for 1BHK, 2BHK, 3BHK, and villa homes — with clear inclusions, branded materials, and predictable timelines.",
    highlights: [
      "Essential, Premium & Luxury packages to fit your budget",
      "Includes 3D design, modular kitchen, wardrobes & TV unit",
      "10-year warranty and zero hidden charges",
    ],
    images: [
      { src: interior1, alt: "Complete home interior package", portrait: false },
      { src: kitchen1, alt: "Package modular kitchen", portrait: false },
      { src: bedroom1, alt: "Package bedroom wardrobe", portrait: false },
    ],
    seoTitle: "Interior Design Packages Thanjavur | Kolorstones",
    seoDescription:
      "Explore transparent interior design packages in Thanjavur for 1BHK, 2BHK, 3BHK, and villas at Kolorstones Home Interiors.",
  },
  {
    slug: "interior-design-cost-in-thanjavur",
    keyword: "interior design cost in Thanjavur",
    badge: "Cost Guide",
    title: "Interior Design Cost in Thanjavur",
    description:
      "Plan your home budget confidently with a transparent breakdown of interior design cost in Thanjavur — covering modular kitchens, wardrobes, false ceilings, and full-home turnkey execution.",
    highlights: [
      "Itemized room-by-room estimate before work begins",
      "Clear comparison of BWR ply, HDHMR & finish options",
      "Free site visit and custom 3D quotation",
    ],
    images: [
      { src: kitchen8, alt: "Modular kitchen cost example", portrait: false },
      { src: wardrobe2, alt: "Wardrobe cost example", portrait: false },
      { src: living1, alt: "Living room interior cost example", portrait: false },
    ],
    seoTitle: "Interior Design Cost in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Know the exact interior design cost in Thanjavur. Get a free itemized quotation and 3D design from Kolorstones.",
  },
  {
    slug: "interior-design-cost-per-sq-ft-tamil-nadu",
    keyword: "interior design cost per sq ft Tamil Nadu",
    badge: "Pricing Guide",
    title: "Interior Design Cost Per Sq Ft in Tamil Nadu",
    description:
      "Understand interior design cost per sq ft in Tamil Nadu across different plywood grades, laminates, acrylics, and turnkey scopes — so you can compare quotes apples-to-apples.",
    highlights: [
      "Transparent per-sq-ft rates for kitchens, wardrobes & lofts",
      "No hidden hardware, installation, or transport markups",
      "Serving Thanjavur, Trichy, Kumbakonam & across Tamil Nadu",
    ],
    images: [
      { src: kitchen13, alt: "Per sq ft modular kitchen finish", portrait: false },
      { src: wardrobe4, alt: "Per sq ft modular wardrobe", portrait: false },
      { src: tvunit1, alt: "Living room TV unit pricing", portrait: false },
    ],
    seoTitle: "Interior Design Cost Per Sq Ft Tamil Nadu | Kolorstones",
    seoDescription:
      "Check transparent interior design cost per sq ft in Tamil Nadu for modular kitchens, wardrobes, and full homes.",
  },
  {
    slug: "low-budget-interior-design-thanjavur",
    keyword: "low budget interior design Thanjavur",
    badge: "Budget Friendly",
    title: "Low Budget Interior Design in Thanjavur",
    description:
      "Achieve a clean, modern home without overspending. Our low budget interior design in Thanjavur focuses on high-impact essentials, durable BWR ply, and smart laminate combinations.",
    highlights: [
      "Value-engineered layouts that prioritize daily utility",
      "Durable BWR plywood & soft-close hardware even on a budget",
      "Fixed-budget quotes with zero surprise add-ons",
    ],
    images: [
      { src: kitchen28, alt: "Low budget modular kitchen in Thanjavur", portrait: false },
      { src: bedroom2, alt: "Budget-friendly bedroom wardrobe", portrait: false },
      { src: tvunit3, alt: "Simple modern TV unit", portrait: false },
    ],
    seoTitle: "Low Budget Interior Design Thanjavur | Kolorstones",
    seoDescription:
      "Get stylish, durable low budget interior design in Thanjavur with transparent pricing from Kolorstones Home Interiors.",
  },
  {
    slug: "budget-home-interior-thanjavur",
    keyword: "budget home interior Thanjavur",
    badge: "Smart Value",
    title: "Budget Home Interior in Thanjavur",
    description:
      "Our budget home interior in Thanjavur brings thoughtful space planning and factory-finished woodwork within reach — ideal for first-time homeowners and rental-ready apartments.",
    highlights: [
      "Essential kitchen, wardrobe & TV unit packages",
      "Clean, low-maintenance matte & woodgrain laminates",
      "On-time handover with 10-year woodwork warranty",
    ],
    images: [
      { src: bedroom1, alt: "Budget home bedroom interior", portrait: false },
      { src: kitchen29, alt: "Budget home modular kitchen", portrait: false },
      { src: living4, alt: "Budget living room interior", portrait: false },
    ],
    seoTitle: "Budget Home Interior Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Affordable budget home interior in Thanjavur with quality BWR ply and custom 3D design by Kolorstones.",
  },
  {
    slug: "2bhk-interior-cost-thanjavur",
    keyword: "2BHK interior cost Thanjavur",
    badge: "2BHK Estimate",
    title: "2BHK Interior Cost in Thanjavur",
    description:
      "Get a realistic, itemized 2BHK interior cost in Thanjavur covering your modular kitchen, two bedroom wardrobes, TV unit, pooja unit, and false ceiling — tailored to your exact floor plan.",
    highlights: [
      "Clear breakdown for Essential, Standard & Premium 2BHK scopes",
      "Customizable inclusions — pay only for what you need",
      "Free floor-plan review and 3D cost estimate",
    ],
    images: [
      { src: living1, alt: "2BHK living room interior", portrait: false },
      { src: kitchen1, alt: "2BHK modular kitchen", portrait: false },
      { src: bedroom5, alt: "2BHK master bedroom", portrait: false },
    ],
    seoTitle: "2BHK Interior Cost in Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Check itemized 2BHK interior cost in Thanjavur. Get a free 3D design and custom quote from Kolorstones Home Interiors.",
  },
  {
    slug: "interior-designer-charges-thanjavur",
    keyword: "interior designer charges Thanjavur",
    badge: "Design Fees",
    title: "Interior Designer Charges in Thanjavur",
    description:
      "We keep interior designer charges in Thanjavur straightforward and transparent — whether you opt for a turnkey modular package or a custom 3D design-and-execution scope.",
    highlights: [
      "No hidden consultation or site-measurement fees",
      "Clear breakdown between design, material & execution costs",
      "Flexible packages tailored to your home size and budget",
    ],
    images: [
      { src: interior1, alt: "Interior design charges in Thanjavur", portrait: false },
      { src: kitchen10, alt: "Modular kitchen design & execution", portrait: false },
      { src: bedroom5, alt: "Master bedroom interior", portrait: false },
    ],
    seoTitle: "Interior Designer Charges Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Understand interior designer charges in Thanjavur with transparent turnkey quotes and zero hidden fees from Kolorstones.",
  },
  {
    slug: "free-interior-design-consultation-thanjavur",
    keyword: "free interior design consultation Thanjavur",
    badge: "Free Consultation",
    title: "Free Interior Design Consultation in Thanjavur",
    description:
      "Book a free interior design consultation in Thanjavur with our senior designers. Share your floor plan, explore material samples, and get an initial budget estimate with zero obligation.",
    highlights: [
      "One-on-one session at our Nanjikottai studio or on-site",
      "Floor-plan review, layout ideas & material guidance",
      "Zero-obligation 3D quotation tailored to your home",
    ],
    images: [
      { src: living1, alt: "Free interior design consultation in Thanjavur", portrait: false },
      { src: kitchen1, alt: "Custom kitchen layout consultation", portrait: false },
      { src: dining1, alt: "Dining space planning consultation", portrait: false },
    ],
    seoTitle: "Free Interior Design Consultation Thanjavur | Kolorstones",
    seoDescription:
      "Book a free interior design consultation in Thanjavur with Kolorstones Home Interiors. Get floor-plan ideas and a custom quote.",
  },
  {
    slug: "interior-design-quotation-thanjavur",
    keyword: "interior design quotation Thanjavur",
    badge: "Itemized Quote",
    title: "Interior Design Quotation in Thanjavur",
    description:
      "Receive a detailed, room-by-room interior design quotation in Thanjavur listing plywood grade, laminate/acrylic finishes, hardware brands, and exact dimensions — so you know what you pay for.",
    highlights: [
      "Line-by-line specification of carcass, shutters & fittings",
      "Transparent pricing with milestone-based payment terms",
      "Fast turnaround within 48 hours of site measurement",
    ],
    images: [
      { src: kitchen13, alt: "Itemized modular kitchen quotation", portrait: false },
      { src: wardrobe2, alt: "Custom wardrobe quotation", portrait: false },
      { src: tvunit1, alt: "Living room TV unit quotation", portrait: false },
    ],
    seoTitle: "Interior Design Quotation Thanjavur | Kolorstones",
    seoDescription:
      "Get a transparent, itemized interior design quotation in Thanjavur from Kolorstones Home Interiors.",
  },
  {
    slug: "interior-design-emi-thanjavur",
    keyword: "interior design EMI Thanjavur",
    badge: "Easy Payments",
    title: "Interior Design EMI Options in Thanjavur",
    description:
      "Build your dream home without straining your savings. Ask about our flexible payment milestones and interior design EMI options in Thanjavur for full-home and modular kitchen projects.",
    highlights: [
      "Stage-wise milestone payments linked to work progress",
      "Flexible financing guidance for 2BHK, 3BHK & villa interiors",
      "Transparent terms with zero hidden processing surprises",
    ],
    images: [
      { src: bedroom8, alt: "Full home bedroom interior with easy payments", portrait: true },
      { src: kitchen2, alt: "Modular kitchen with flexible payment plan", portrait: false },
      { src: living3, alt: "Living room interior in Thanjavur", portrait: false },
    ],
    seoTitle: "Interior Design EMI Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Explore flexible milestone payments and interior design EMI options in Thanjavur with Kolorstones Home Interiors.",
  },
  {
    slug: "interior-designers-contact-number-thanjavur",
    keyword: "interior designers contact number Thanjavur",
    badge: "Get In Touch",
    title: "Interior Designers Contact in Thanjavur",
    description:
      "Reach Kolorstones Home Interiors in Nanjikottai, Thanjavur directly by phone, WhatsApp, or studio visit to schedule your site measurement and discuss your home interior requirements.",
    highlights: [
      "Quick response on phone & WhatsApp for site visits",
      "Studio located in Nanjikottai, Thanjavur, Tamil Nadu",
      "Serving Thanjavur, Trichy, Kumbakonam & Pattukkottai",
    ],
    images: [
      { src: living2, alt: "Kolorstones Home Interiors Thanjavur", portrait: false },
      { src: kitchen16, alt: "Custom modular kitchen by Kolorstones", portrait: false },
      { src: pooja1, alt: "Pooja room interior by Kolorstones", portrait: false },
    ],
    seoTitle: "Interior Designers Contact Number Thanjavur | Kolorstones",
    seoDescription:
      "Contact Kolorstones Home Interiors in Thanjavur via phone, WhatsApp, or studio visit for a free interior design consultation.",
  },
  {
    slug: "luxury-interior-designers-thanjavur",
    keyword: "luxury interior designers Thanjavur",
    badge: "Luxury Living",
    title: "Luxury Interior Designers in Thanjavur",
    description:
      "Our luxury interior designers in Thanjavur craft refined, bespoke residences featuring natural veneers, fluted glass, marble-finish backdrops, island kitchens, and layered architectural lighting.",
    highlights: [
      "Curated veneers, PU finishes, quartz & brushed-brass accents",
      "Bespoke walk-in wardrobes, island kitchens & home bars",
      "White-glove turnkey execution with dedicated supervision",
    ],
    images: [
      { src: ceiling1, alt: "Luxury false ceiling and lighting", portrait: true },
      { src: kitchen11, alt: "Luxury island modular kitchen", portrait: false },
      { src: tvunit4, alt: "Luxury living room TV wall", portrait: false },
    ],
    seoTitle: "Luxury Interior Designers Thanjavur | Kolorstones",
    seoDescription:
      "Bespoke luxury interior designers in Thanjavur for villas and premium residences by Kolorstones Home Interiors.",
  },
  {
    slug: "modern-interior-design-thanjavur",
    keyword: "modern interior design Thanjavur",
    badge: "Contemporary",
    title: "Modern Interior Design in Thanjavur",
    description:
      "Clean lines, clutter-free storage, and warm neutral palettes define our modern interior design in Thanjavur — built for contemporary families who value both style and everyday practicality.",
    highlights: [
      "Handleless G-profile kitchens & sleek sliding wardrobes",
      "Warm cove lighting, fluted panels & floating consoles",
      "3D visualization to preview every modern detail",
    ],
    images: [
      { src: tvunit2, alt: "Modern living room interior in Thanjavur", portrait: false },
      { src: kitchen24, alt: "Sleek modern modular kitchen", portrait: false },
      { src: bedroom9, alt: "Modern bedroom with cove lighting", portrait: false },
    ],
    seoTitle: "Modern Interior Design Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Sleek modern interior design in Thanjavur with handleless kitchens, floating TV units, and ambient lighting by Kolorstones.",
  },
  {
    slug: "traditional-south-indian-home-interior",
    keyword: "traditional South Indian home interior",
    badge: "Heritage & Warmth",
    title: "Traditional South Indian Home Interior",
    description:
      "Blend cultural warmth with modern convenience through our traditional South Indian home interior designs — featuring teakwood-tone pooja rooms, brass bell accents, jaali partitions, and airy courtyards.",
    highlights: [
      "Custom pooja mandirs with CNC jaali & warm backlighting",
      "Rich teak, walnut & rosewood-inspired laminate/veneer tones",
      "Vastu-aligned layouts for kitchens, entrances & prayer rooms",
    ],
    images: [
      { src: pooja1, alt: "Traditional South Indian pooja room interior", portrait: false },
      { src: pooja2, alt: "Wooden mandir with CNC jaali doors", portrait: false },
      { src: pooja3, alt: "South Indian pooja unit with warm lighting", portrait: false },
    ],
    seoTitle: "Traditional South Indian Home Interior | Kolorstones",
    seoDescription:
      "Authentic traditional South Indian home interior with custom pooja rooms, teak finishes, and Vastu-friendly layouts by Kolorstones.",
  },
  {
    slug: "interior-designers-in-kumbakonam",
    keyword: "interior designers in Kumbakonam",
    badge: "Kumbakonam",
    title: "Interior Designers in Kumbakonam",
    description:
      "Serving homeowners across Kumbakonam from our nearby Thanjavur studio, Kolorstones delivers complete residential interiors, modular kitchens, wardrobes, and pooja rooms with on-site supervision.",
    highlights: [
      "Free site visit & measurement anywhere in Kumbakonam",
      "Factory-finished modular kitchens & wardrobes delivered on time",
      "10-year warranty on modular woodwork and hardware",
    ],
    images: [
      { src: interior1, alt: "Home interior design in Kumbakonam", portrait: false },
      { src: kitchen1, alt: "Modular kitchen in Kumbakonam", portrait: false },
      { src: bedroom5, alt: "Bedroom interior in Kumbakonam", portrait: false },
    ],
    seoTitle: "Interior Designers in Kumbakonam | Kolorstones Home Interiors",
    seoDescription:
      "Trusted interior designers in Kumbakonam for modular kitchens, wardrobes, pooja rooms, and full home interiors by Kolorstones.",
  },
  {
    slug: "modular-kitchen-in-kumbakonam",
    keyword: "modular kitchen in Kumbakonam",
    badge: "Kumbakonam Kitchens",
    title: "Modular Kitchen in Kumbakonam",
    description:
      "Upgrade your Kumbakonam home with a custom modular kitchen built from BWR waterproof plywood, soft-close tandem drawers, and heat-resistant finishes tailored for Indian cooking.",
    highlights: [
      "L-shaped, U-shaped, parallel & island kitchen layouts",
      "BWR waterproof ply & branded soft-close fittings",
      "Free 3D kitchen design & itemized quote in Kumbakonam",
    ],
    images: [
      { src: kitchen3, alt: "Modular kitchen in Kumbakonam", portrait: false },
      { src: kitchen5, alt: "Custom modular kitchen with chimney", portrait: false },
      { src: kitchen10, alt: "Modern modular kitchen cabinets", portrait: false },
    ],
    seoTitle: "Modular Kitchen in Kumbakonam | Kolorstones Home Interiors",
    seoDescription:
      "Custom modular kitchen in Kumbakonam with BWR waterproof ply, 3D design, and turnkey installation by Kolorstones.",
  },
  {
    slug: "interior-designers-in-pattukkottai",
    keyword: "interior designers in Pattukkottai",
    badge: "Pattukkottai",
    title: "Interior Designers in Pattukkottai",
    description:
      "Bringing studio-grade home interiors to Pattukkottai. Kolorstones Home Interiors designs and executes modular kitchens, wardrobes, TV units, and pooja rooms with dedicated site supervision.",
    highlights: [
      "Free site visit & measurement across Pattukkottai",
      "Custom 3D designs for independent homes & apartments",
      "BWR waterproof ply & 10-year modular woodwork warranty",
    ],
    images: [
      { src: interior1, alt: "Home interior design in Pattukkottai", portrait: false },
      { src: kitchen1, alt: "Modular kitchen in Pattukkottai", portrait: false },
      { src: bedroom5, alt: "Bedroom interior in Pattukkottai", portrait: false },
    ],
    seoTitle: "Interior Designers in Pattukkottai | Kolorstones Home Interiors",
    seoDescription:
      "Trusted interior designers in Pattukkottai for modular kitchens, wardrobes, and full home interiors by Kolorstones.",
  },
  {
    slug: "modular-kitchen-in-pattukkottai",
    keyword: "modular kitchen in Pattukkottai",
    badge: "Pattukkottai Kitchens",
    title: "Modular Kitchen in Pattukkottai",
    description:
      "Upgrade your Pattukkottai kitchen with factory-finished modular cabinets, BWR waterproof plywood, and soft-close hardware built for daily South Indian cooking.",
    highlights: [
      "L-shaped, U-shaped & parallel modular kitchen layouts",
      "Moisture-resistant BWR ply & branded tandem drawers",
      "Clean installation with chimney & hob integration",
    ],
    images: [
      { src: kitchen3, alt: "Modular kitchen in Pattukkottai", portrait: false },
      { src: kitchen5, alt: "Custom kitchen cabinets in Pattukkottai", portrait: false },
      { src: kitchen10, alt: "Modern modular kitchen design", portrait: false },
    ],
    seoTitle: "Modular Kitchen in Pattukkottai | Kolorstones Home Interiors",
    seoDescription:
      "Custom modular kitchen in Pattukkottai with BWR waterproof ply, 3D design, and turnkey execution by Kolorstones.",
  },
  {
    slug: "interior-designers-in-papanasam",
    keyword: "interior designers in Papanasam",
    badge: "Papanasam",
    title: "Interior Designers in Papanasam",
    description:
      "Located just minutes away in Thanjavur, Kolorstones serves Papanasam homeowners with end-to-end residential interiors, modular kitchens, wardrobes, and traditional pooja rooms.",
    highlights: [
      "Quick on-site visits & measurements in Papanasam",
      "Transparent itemized quotes with zero hidden costs",
      "End-to-end carpentry, false ceiling & lighting execution",
    ],
    images: [
      { src: living1, alt: "Living room interior in Papanasam", portrait: false },
      { src: pooja1, alt: "Pooja room design in Papanasam", portrait: false },
      { src: bedroom3, alt: "Bedroom interior in Papanasam", portrait: false },
    ],
    seoTitle: "Interior Designers in Papanasam | Kolorstones Home Interiors",
    seoDescription:
      "Reliable interior designers in Papanasam for modular kitchens, wardrobes, pooja rooms, and turnkey homes by Kolorstones.",
  },
  {
    slug: "interior-designers-in-orathanadu",
    keyword: "interior designers in Orathanadu",
    badge: "Orathanadu",
    title: "Interior Designers in Orathanadu",
    description:
      "Kolorstones Home Interiors brings modern, durable home interiors to Orathanadu — crafting custom modular kitchens, wardrobes, TV units, and false ceilings tailored to your family's needs.",
    highlights: [
      "Free site visit & 3D design consultation in Orathanadu",
      "Durable BWR ply & termite-resistant finishes",
      "On-time turnkey handover with site supervision",
    ],
    images: [
      { src: living2, alt: "Home interior design in Orathanadu", portrait: false },
      { src: kitchen8, alt: "Modular kitchen in Orathanadu", portrait: false },
      { src: wardrobe2, alt: "Custom wardrobe in Orathanadu", portrait: false },
    ],
    seoTitle: "Interior Designers in Orathanadu | Kolorstones Home Interiors",
    seoDescription:
      "Expert interior designers in Orathanadu for modular kitchens, wardrobes, and full home interiors by Kolorstones.",
  },
  {
    slug: "interior-designers-in-mayiladuthurai",
    keyword: "interior designers in Mayiladuthurai",
    badge: "Mayiladuthurai",
    title: "Interior Designers in Mayiladuthurai",
    description:
      "Serving Mayiladuthurai with complete residential and commercial interior solutions — from 3D concept visualization to factory-finished modular kitchens, wardrobes, and false ceilings.",
    highlights: [
      "Dedicated project execution across Mayiladuthurai",
      "Custom 1BHK, 2BHK, 3BHK & villa interior packages",
      "10-year warranty on modular woodwork and hardware",
    ],
    images: [
      { src: bedroom8, alt: "Bedroom interior in Mayiladuthurai", portrait: true },
      { src: kitchen11, alt: "Modular kitchen in Mayiladuthurai", portrait: false },
      { src: dining1, alt: "Dining room interior in Mayiladuthurai", portrait: false },
    ],
    seoTitle: "Interior Designers in Mayiladuthurai | Kolorstones",
    seoDescription:
      "Trusted interior designers in Mayiladuthurai for modular kitchens, wardrobes, and turnkey home interiors by Kolorstones.",
  },
  {
    slug: "interior-designers-in-tiruvarur",
    keyword: "interior designers in Tiruvarur",
    badge: "Tiruvarur",
    title: "Interior Designers in Tiruvarur",
    description:
      "Transform your Tiruvarur home with Kolorstones Home Interiors — offering custom 3D designs, BWR-ply modular kitchens, sliding wardrobes, pooja mandirs, and turnkey execution.",
    highlights: [
      "End-to-end design & execution across Tiruvarur district",
      "Transparent per-sq-ft pricing & milestone payments",
      "Skilled carpentry & clean, on-time handover",
    ],
    images: [
      { src: tvunit2, alt: "Living room TV unit in Tiruvarur", portrait: false },
      { src: kitchen16, alt: "Modular kitchen in Tiruvarur", portrait: false },
      { src: bedroom9, alt: "Master bedroom interior in Tiruvarur", portrait: false },
    ],
    seoTitle: "Interior Designers in Tiruvarur | Kolorstones Home Interiors",
    seoDescription:
      "Experienced interior designers in Tiruvarur for modular kitchens, bedrooms, and full home interiors by Kolorstones.",
  },
  {
    slug: "interior-designers-in-trichy",
    keyword: "interior designers in Trichy",
    badge: "Trichy",
    title: "Interior Designers in Trichy",
    description:
      "Kolorstones Home Interiors serves Trichy (Tiruchirappalli) with contemporary residential and commercial interiors — combining 3D visualization, factory-finished woodwork, and turnkey delivery.",
    highlights: [
      "Serving apartments, villas & offices across Trichy",
      "Modular kitchens, wardrobes, false ceilings & TV units",
      "10-year warranty with dedicated site supervision",
    ],
    images: [
      { src: ceiling1, alt: "False ceiling and living interior in Trichy", portrait: true },
      { src: kitchen2, alt: "Island modular kitchen in Trichy", portrait: false },
      { src: living3, alt: "Modern living room in Trichy", portrait: false },
    ],
    seoTitle: "Interior Designers in Trichy | Kolorstones Home Interiors",
    seoDescription:
      "Top interior designers in Trichy for apartments, villas, modular kitchens, and turnkey execution by Kolorstones.",
  },
  {
    slug: "interior-designers-medical-college-road-thanjavur",
    keyword: "interior designers Medical College Road Thanjavur",
    badge: "Medical College Rd",
    title: "Interior Designers near Medical College Road, Thanjavur",
    description:
      "Located right in Nanjikottai near Medical College Road, Thanjavur, Kolorstones offers fast on-site visits, studio material selection, and turnkey interiors for homes and clinics.",
    highlights: [
      "Minutes away from Medical College Road, Thanjavur",
      "Residential homes, apartments & medical clinic interiors",
      "Free site measurement and 3D quotation",
    ],
    images: [
      { src: study4, alt: "Clinic and home office interior near Medical College Road", portrait: false },
      { src: kitchen1, alt: "Modular kitchen near Medical College Road", portrait: false },
      { src: bedroom6, alt: "Bedroom interior near Medical College Road", portrait: false },
    ],
    seoTitle: "Interior Designers Medical College Road Thanjavur | Kolorstones",
    seoDescription:
      "Visit Kolorstones near Medical College Road, Thanjavur for residential, clinic, and modular kitchen interiors.",
  },
  {
    slug: "interior-designers-vallam-thanjavur",
    keyword: "interior designers Vallam Thanjavur",
    badge: "Vallam",
    title: "Interior Designers in Vallam, Thanjavur",
    description:
      "Serving Vallam and surrounding Thanjavur neighborhoods with complete home interior design — from modular kitchens and wardrobes to false ceilings and custom pooja rooms.",
    highlights: [
      "Fast site visits & supervision in Vallam, Thanjavur",
      "BWR waterproof ply & branded soft-close hardware",
      "Transparent pricing for 1BHK, 2BHK, 3BHK & villas",
    ],
    images: [
      { src: interior1, alt: "Home interior in Vallam, Thanjavur", portrait: false },
      { src: kitchen13, alt: "Modular kitchen in Vallam", portrait: false },
      { src: wardrobe4, alt: "Custom wardrobe in Vallam", portrait: false },
    ],
    seoTitle: "Interior Designers Vallam Thanjavur | Kolorstones Home Interiors",
    seoDescription:
      "Trusted interior designers in Vallam, Thanjavur for modular kitchens, wardrobes, and turnkey home interiors.",
  },
  {
    slug: "modular-kitchen-in-mayiladuthurai",
    keyword: "modular kitchen in Mayiladuthurai",
    badge: "Mayiladuthurai Kitchens",
    title: "Modular Kitchen in Mayiladuthurai",
    description:
      "Get a durable, easy-to-clean modular kitchen in Mayiladuthurai crafted with BWR waterproof plywood, soft-close tandem drawers, and custom 3D layouts designed for Indian cooking.",
    highlights: [
      "L-shaped, U-shaped, parallel & island kitchen layouts",
      "Moisture-resistant BWR ply & acrylic/laminate shutters",
      "Free 3D kitchen design & turnkey installation",
    ],
    images: [
      { src: kitchen5, alt: "Modular kitchen in Mayiladuthurai", portrait: false },
      { src: kitchen10, alt: "Modern modular kitchen cabinets", portrait: false },
      { src: kitchen24, alt: "Handleless modular kitchen in Mayiladuthurai", portrait: false },
    ],
    seoTitle: "Modular Kitchen in Mayiladuthurai | Kolorstones Home Interiors",
    seoDescription:
      "Custom modular kitchen in Mayiladuthurai with BWR waterproof ply, 3D design, and turnkey execution by Kolorstones.",
  },
  {
    slug: "thanjavur-interior-designer-tamil",
    keyword: "தஞ்சாவூர் இன்டீரியர் டிசைனர்",
    badge: "தஞ்சாவூர் ஸ்டுடியோ",
    title: "தஞ்சாவூர் இன்டீரியர் டிசைனர் (Thanjavur Interior Designer)",
    description:
      "தஞ்சாவூர் மற்றும் டெல்டா பகுதிகளில் உங்கள் வீடு மற்றும் அலுவலகத்தை அழகாகவும் நீடித்துழைக்கும் வகையிலும் வடிவமைக்கும் Kolorstones Home Interiors. 3D டிசைன் முதல் இறுதி ஒப்படைப்பு வரை முழுமையான சேவை.",
    highlights: [
      "1BHK, 2BHK, 3BHK வீடுகள் மற்றும் வில்லாக்களுக்கான 3D இன்டீரியர் டிசைன்",
      "BWR வாட்டர்ப்ரூஃப் பிளைவுட் மற்றும் பிராண்டட் சாஃப்ட்-க்ளோஸ் ஹார்டுவேர்",
      "தெளிவான விலைப்பட்டியல் மற்றும் 10 ஆண்டு வாரண்டி",
    ],
    images: [
      { src: interior1, alt: "தஞ்சாவூர் வீட்டு இன்டீரியர் டிசைன்", portrait: false },
      { src: kitchen1, alt: "தஞ்சாவூர் மாடுலர் கிச்சன்", portrait: false },
      { src: bedroom5, alt: "பெட்ரூம் இன்டீரியர் தஞ்சாவூர்", portrait: false },
    ],
    seoTitle: "தஞ்சாவூர் இன்டீரியர் டிசைனர் | Kolorstones Home Interiors",
    seoDescription:
      "தஞ்சாவூரில் சிறந்த இன்டீரியர் டிசைனர் - மாடுலர் கிச்சன், வார்ட்ரோப், பூஜை அறை மற்றும் முழு வீட்டு இன்டீரியர் சேவைகள்.",
  },
  {
    slug: "thanjavur-modular-kitchen-tamil",
    keyword: "தஞ்சாவூர் மாடுலர் கிச்சன்",
    badge: "மாடுலர் கிச்சன்",
    title: "தஞ்சாவூர் மாடுலர் கிச்சன் (Thanjavur Modular Kitchen)",
    description:
      "இந்திய சமையலுக்கு ஏற்றவாறு நீர்ப்புகா BWR பிளைவுட், சாஃப்ட்-க்ளோஸ் டிராயர்கள் மற்றும் நவீன சிம்னி-ஹாப் வசதியுடன் கூடிய தஞ்சாவூர் மாடுலர் கிச்சன்.",
    highlights: [
      "L-shaped, U-shaped, Parallel மற்றும் Island கிச்சன் டிசைன்கள்",
      "BWR வாட்டர்ப்ரூஃப் பிளைவுட் & HDHMR ஷட்டர்கள்",
      "இலவச சைட் விசிட் மற்றும் 3D கிச்சன் டிசைன்",
    ],
    images: [
      { src: kitchen2, alt: "தஞ்சாவூர் மாடுலர் கிச்சன் டிசைன்", portrait: false },
      { src: kitchen3, alt: "நவீன L-shaped மாடுலர் கிச்சன்", portrait: false },
      { src: kitchen10, alt: "மாடுலர் கிச்சன் கேபினெட்கள்", portrait: false },
    ],
    seoTitle: "தஞ்சாவூர் மாடுலர் கிச்சன் | Kolorstones Home Interiors",
    seoDescription:
      "தஞ்சாவூரில் நீடித்துழைக்கும் மாடுலர் கிச்சன் - BWR பிளைவுட், 3D டிசைன் மற்றும் 10 ஆண்டு வாரண்டி.",
  },
  {
    slug: "modular-kitchen-price-tamil",
    keyword: "மாடுலர் கிச்சன் விலை",
    badge: "விலை விவரம்",
    title: "மாடுலர் கிச்சன் விலை (Modular Kitchen Price)",
    description:
      "உங்கள் சமையலறை அளவு, பிளைவுட் தரம் மற்றும் லேமினேட்/அக்ரிலிக் ஃபினிஷ் அடிப்படையில் வெளிப்படையான மாடுலர் கிச்சன் விலை விவரத்தை பெறுங்கள்.",
    highlights: [
      "மறைமுக கட்டணங்கள் இல்லாத தெளிவான விலைப்பட்டியல்",
      "பட்ஜெட் முதல் பிரீமியம் வரை பல மெட்டீரியல் தேர்வுகள்",
      "இலவச அளவீடு மற்றும் 3D மதிப்பீடு",
    ],
    images: [
      { src: kitchen8, alt: "மாடுலர் கிச்சன் விலை உதாரணம்", portrait: false },
      { src: kitchen13, alt: "சதுர அடி அடிப்படையிலான கிச்சன்", portrait: false },
      { src: kitchen28, alt: "பட்ஜெட் மாடுலர் கிச்சன்", portrait: false },
    ],
    seoTitle: "மாடுலர் கிச்சன் விலை | Kolorstones Home Interiors Thanjavur",
    seoDescription:
      "தஞ்சாவூரில் மாடுலர் கிச்சன் விலை மற்றும் இலவச 3D மதிப்பீட்டை Kolorstones Home Interiors-இடம் பெறுங்கள்.",
  },
  {
    slug: "veettu-interior-design-tamil",
    keyword: "வீட்டு இன்டீரியர் டிசைன்",
    badge: "வீட்டு இன்டீரியர்",
    title: "வீட்டு இன்டீரியர் டிசைன் (Home Interior Design)",
    description:
      "லிவிங் ரூம், சமையலறை, படுக்கையறை, பூஜை அறை மற்றும் ஃபால்ஸ் சீலிங் என உங்கள் முழு வீட்டையும் அழகாகவும் வசதியாகவும் மாற்றும் வீட்டு இன்டீரியர் டிசைன்.",
    highlights: [
      "முழு வீட்டுக்குமான ஒருங்கிணைந்த வண்ணம் மற்றும் டிசைன்",
      "தரமான மரம், பிளைவுட் மற்றும் பிராண்டட் ஃபிட்டிங்ஸ்",
      "குறிப்பிட்ட காலத்திற்குள் சுத்தமான ஒப்படைப்பு",
    ],
    images: [
      { src: living1, alt: "வீட்டு லிவிங் ரூம் இன்டீரியர்", portrait: false },
      { src: dining1, alt: "வீட்டு டைனிங் ரூம் டிசைன்", portrait: false },
      { src: bedroom8, alt: "வீட்டு படுக்கையறை இன்டீரியர்", portrait: true },
    ],
    seoTitle: "வீட்டு இன்டீரியர் டிசைன் | Kolorstones Home Interiors",
    seoDescription:
      "உங்கள் வீட்டிற்கு ஏற்ற நவீன வீட்டு இன்டீரியர் டிசைன் சேவைகள் - தஞ்சாவூர் Kolorstones Home Interiors.",
  },
  {
    slug: "pooja-arai-design-tamil",
    keyword: "பூஜை அறை டிசைன்",
    badge: "பூஜை அறை",
    title: "பூஜை அறை டிசைன் (Pooja Room Design)",
    description:
      "CNC ஜாலி கதவுகள், ஓம் பேக்லிட் பேனல், பித்தளை மணி அலங்காரம் மற்றும் பூஜை பொருட்களுக்கான டிராயர்களுடன் கூடிய பாரம்பரிய மற்றும் நவீன பூஜை அறை டிசைன்.",
    highlights: [
      "வாஸ்து முறைப்படி தனி பூஜை அறை மற்றும் மந்திர் யூனிட்கள்",
      "தேக்கு மற்றும் வால்நட் ஃபினிஷ் CNC ஜாலி கதவுகள்",
      "விளக்கு மற்றும் பூஜை பொருட்களுக்கான மறைக்கப்பட்ட சேமிப்பு",
    ],
    images: [
      { src: pooja1, alt: "பூஜை அறை டிசைன் தஞ்சாவூர்", portrait: false },
      { src: pooja2, alt: "CNC ஜாலி பூஜை மந்திர்", portrait: false },
      { src: pooja3, alt: "நவீன பூஜை அறை அலங்காரம்", portrait: false },
    ],
    seoTitle: "பூஜை அறை டிசைன் | Kolorstones Home Interiors Thanjavur",
    seoDescription:
      "பாரம்பரிய மற்றும் நவீன பூஜை அறை டிசைன் - CNC ஜாலி கதவுகள் மற்றும் தேக்கு ஃபினிஷ் உடன் Kolorstones.",
  },
  {
    slug: "kuraintha-selavil-interior-design-tamil",
    keyword: "குறைந்த செலவில் இன்டீரியர் டிசைன்",
    badge: "பட்ஜெட் இன்டீரியர்",
    title: "குறைந்த செலவில் இன்டீரியர் டிசைன் (Budget Interior Design)",
    description:
      "தரத்தில் சமரசம் இல்லாமல் உங்கள் பட்ஜெட்டிற்குள் வீட்டை அழகுபடுத்தும் குறைந்த செலவில் இன்டீரியர் டிசைன் பேக்கேஜ்கள்.",
    highlights: [
      "1BHK மற்றும் 2BHK வீடுகளுக்கான சிக்கனமான பேக்கேஜ்கள்",
      "நீடித்துழைக்கும் BWR பிளைவுட் மற்றும் லேமினேட் ஃபினிஷ்",
      "தெளிவான விலை மற்றும் மறைமுக செலவுகள் இல்லை",
    ],
    images: [
      { src: kitchen29, alt: "குறைந்த செலவில் மாடுலர் கிச்சன்", portrait: false },
      { src: bedroom2, alt: "பட்ஜெட் பெட்ரூம் வார்ட்ரோப்", portrait: false },
      { src: tvunit3, alt: "எளிமையான டிவி யூனிட் டிசைன்", portrait: false },
    ],
    seoTitle: "குறைந்த செலவில் இன்டீரியர் டிசைன் | Kolorstones",
    seoDescription:
      "தஞ்சாவூரில் குறைந்த செலவில் தரமான வீட்டு இன்டீரியர் டிசைன் மற்றும் மாடுலர் கிச்சன் சேவைகள்.",
  },
  {
    slug: "bedroom-wardrobe-design-tamil",
    keyword: "பெட்ரூம் வார்ட்ரோப் டிசைன்",
    badge: "வார்ட்ரோப்",
    title: "பெட்ரூம் வார்ட்ரோப் டிசைன் (Bedroom Wardrobe Design)",
    description:
      "இடத்தை மிச்சப்படுத்தும் ஸ்லைடிங் வார்ட்ரோப், லாஃப்ட் ஸ்டோரேஜ், கண்ணாடி கதவுகள் மற்றும் உள்ளமைக்கப்பட்ட டிரஸ்ஸிங் யூனிட்டுடன் கூடிய பெட்ரூம் வார்ட்ரோப் டிசைன்.",
    highlights: [
      "ஸ்லைடிங் மற்றும் ஹிஞ்ச்டு வார்ட்ரோப் வகைகள்",
      "லாஃப்ட் வரை முழு உயர சேமிப்பு வசதி",
      "உள்ளமைக்கப்பட்ட லாக்கர், டிராயர் மற்றும் ஹேங்கர் வசதி",
    ],
    images: [
      { src: wardrobe1, alt: "பெட்ரூம் வார்ட்ரோப் டிசைன்", portrait: false },
      { src: wardrobe2, alt: "லாஃப்ட் உடன் கூடிய வார்ட்ரோப்", portrait: false },
      { src: wardrobe4, alt: "நவீன மாடுலர் வார்ட்ரோப்", portrait: false },
    ],
    seoTitle: "பெட்ரூம் வார்ட்ரோப் டிசைன் | Kolorstones Home Interiors",
    seoDescription:
      "தஞ்சாவூரில் நவீன பெட்ரூம் வார்ட்ரோப் மற்றும் ஸ்லைடிங் வார்ட்ரோப் டிசைன் சேவைகள்.",
  },
  {
    slug: "kitchen-cabinet-thanjavur-tamil",
    keyword: "கிச்சன் கேபினெட் தஞ்சாவூர்",
    badge: "கிச்சன் கேபினெட்",
    title: "கிச்சன் கேபினெட் தஞ்சாவூர் (Kitchen Cabinet Thanjavur)",
    description:
      "ஈரப்பதம் மற்றும் கரையான் எதிர்ப்பு BWR பிளைவுட், சாஃப்ட்-க்ளோஸ் ஹிஞ்சுகள் மற்றும் அழகான லேமினேட்/கிளாஸ் ஷட்டர்களுடன் கூடிய கிச்சன் கேபினெட் தஞ்சாவூர்.",
    highlights: [
      "நீர்ப்புகா BWR பிளைவுட் மற்றும் பிராண்டட் ஹார்டுவேர்",
      "டல்லி யூனிட், கார்னர் கரோசல் மற்றும் கிராக்கரி கேபினெட்",
      "10 ஆண்டு வாரண்டி மற்றும் சுத்தமான பொருத்துதல்",
    ],
    images: [
      { src: kitchen4, alt: "கிச்சன் கேபினெட் தஞ்சாவூர்", portrait: false },
      { src: kitchen9, alt: "கிளாஸ் ஷட்டர் கிச்சன் கேபினெட்", portrait: false },
      { src: kitchen16, alt: "மாடுலர் கிச்சன் கேபினெட்கள்", portrait: false },
    ],
    seoTitle: "கிச்சன் கேபினெட் தஞ்சாவூர் | Kolorstones Home Interiors",
    seoDescription:
      "தஞ்சாவூரில் தரமான BWR பிளைவுட் கிச்சன் கேபினெட் மற்றும் மாடுலர் சமையலறை வடிவமைப்பு.",
  },
  {
    slug: "kolorstones-home-interiors",
    keyword: "Kolorstones Home Interiors",
    badge: "About Studio",
    title: "Kolorstones Home Interiors",
    description:
      "Kolorstones Home Interiors is a full-service interior design and turnkey execution studio based in Nanjikottai, Thanjavur — crafting residential homes, modular kitchens, and commercial spaces across Tamil Nadu.",
    highlights: [
      "150+ residential & commercial projects delivered",
      "In-house 3D design, factory-finished woodwork & site supervision",
      "Serving Thanjavur, Trichy, Kumbakonam, Pattukkottai & nearby towns",
    ],
    images: [
      { src: interior1, alt: "Kolorstones Home Interiors portfolio", portrait: false },
      { src: kitchen11, alt: "Modular kitchen by Kolorstones Home Interiors", portrait: false },
      { src: ceiling1, alt: "Designer ceiling by Kolorstones Home Interiors", portrait: true },
    ],
    seoTitle: "Kolorstones Home Interiors | Thanjavur, Trichy & Kumbakonam",
    seoDescription:
      "Kolorstones Home Interiors — custom 3D interior design, modular kitchens, wardrobes, and turnkey execution in Thanjavur.",
  },
  {
    slug: "kolorstones-interior-thanjavur",
    keyword: "Kolorstones interior Thanjavur",
    badge: "Thanjavur Studio",
    title: "Kolorstones Interior Thanjavur",
    description:
      "Visit Kolorstones Interior in Nanjikottai, Thanjavur for a free design consultation, material selection, and itemized 3D quotation for your new home or renovation.",
    highlights: [
      "Studio in Nanjikottai, Thanjavur, Tamil Nadu",
      "Complete 1BHK, 2BHK, 3BHK & villa turnkey execution",
      "10-year warranty on modular woodwork and fittings",
    ],
    images: [
      { src: living2, alt: "Kolorstones interior Thanjavur living room", portrait: false },
      { src: kitchen1, alt: "Kolorstones interior Thanjavur modular kitchen", portrait: false },
      { src: pooja1, alt: "Kolorstones interior Thanjavur pooja room", portrait: false },
    ],
    seoTitle: "Kolorstones Interior Thanjavur | Home & Commercial Interiors",
    seoDescription:
      "Kolorstones Interior Thanjavur — book a free site visit and 3D interior design consultation at our Nanjikottai studio.",
  },
];

export function getKeywordSeo(slug: string): KeywordSeoEntry | undefined {
  return KEYWORD_SEO_PAGES.find((entry) => entry.slug === slug);
}
