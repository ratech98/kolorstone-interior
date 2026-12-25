import AnimatedText from "@/components/AnimatedText";

const BRANDS = [
  {
    name: "Asian Paints",
    src: "/brands/asian_paints.webp",
    className: "h-7 md:h-8",
  },
  { name: "Hettich", src: "/brands/hettich.webp", className: "h-7 md:h-8" },
  {
    name: "Kohler",
    src: "/brands/kohler.svg",
    fallback: "/brands/kohler.webp",
    className: "h-5 md:h-6",
  },
  { name: "Häfele", src: "/brands/hafele.webp", className: "h-5 md:h-6" },
  {
    name: "CenturyPly",
    src: "/brands/centuryply.webp",
    className: "h-8 md:h-9",
  },
  { name: "Blum", src: "/brands/blum.webp", className: "h-7 md:h-8" },
  {
    name: "Saint-Gobain",
    src: "/brands/saint_gobain.webp",
    className: "h-9 md:h-10",
  },
  { name: "Greenply", src: "/brands/greenply.webp", className: "h-8 md:h-9" },
  { name: "Siemens", src: "/brands/siemens.webp", className: "h-5 md:h-6" },
];

export default function BrandsWeWorkWith() {
  const marqueeBrands = [...BRANDS, ...BRANDS];

  return (
    <section className="bg-[#f3f3f3] 5 py-14 font-satoshi overflow-hidden">
      <style>{`
        @keyframes brand-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .brand-marquee-track {
          animation: brand-marquee 28s linear infinite;
        }
        .brand-marquee-wrapper:hover .brand-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-6">
        <AnimatedText>
          <p className="text-center text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-[#5E5E5E] mb-10">
            Brands We Work With
          </p>
        </AnimatedText>
      </div>

      <div className="brand-marquee-wrapper relative w-full overflow-hidden">
        <div className="brand-marquee-track flex w-max items-center">
          {marqueeBrands.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex shrink-0 items-center justify-center px-8 md:px-12 [@media(hover:hover)]:grayscale [@media(hover:hover)]:opacity-70 [@media(hover:hover)]:hover:grayscale-0 [@media(hover:hover)]:hover:opacity-100 transition-all duration-300"
            >
              <img
                src={brand.fallback ?? brand.src}
                alt={brand.name}
                className={`${brand.className} w-auto max-w-[140px] object-contain`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
