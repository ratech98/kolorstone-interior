import type { Metadata } from "next";
import AnimatedText from "@/components/AnimatedText";
import GalleryClient from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery | Kolorstones Home Interiors",
  description:
    "Explore our interior design gallery featuring modular kitchens, bedrooms, and custom wardrobes crafted by Kolorstones Home Interiors.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main id="main" className="min-h-screen bg-[#FAFAFA] font-satoshi pt-32 pb-24">
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-16">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <AnimatedText animateOnLoad={true}>
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#3F6A80]/10 text-[#3F6A80] text-sm font-semibold tracking-wider uppercase mb-4">
              Our Portfolio
            </div>
          </AnimatedText>
          <AnimatedText animateOnLoad={true} delay={0.1}>
            <h1 className="text-3xl md:text-5xl font-serif text-[#14120f] leading-tight">
              Crafted Spaces, Tailored to Your Lifestyle
            </h1>
          </AnimatedText>
        </div>

        <GalleryClient />
      </section>
    </main>
  );
}
