import type { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Services & Gallery | Kolorstones Home Interiors",
  description:
    "Explore modular kitchens, bedrooms, wardrobes, living rooms, pooja rooms, and custom interiors crafted by Kolorstones Home Interiors.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main id="main" className="min-h-screen bg-[#FAFAFA] font-satoshi pt-32 pb-24">
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-16">
        <GalleryClient />
      </section>
    </main>
  );
}
