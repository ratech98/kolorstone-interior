"use client";

import { useState } from "react";
import Image from "next/image";
import { GALLERY_CATEGORIES } from "@/lib/gallery-data";

export default function GalleryClient() {
  const [activeId, setActiveId] = useState(GALLERY_CATEGORIES[0].id);
  const activeCategory =
    GALLERY_CATEGORIES.find((cat) => cat.id === activeId) ?? GALLERY_CATEGORIES[0];

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="flex flex-nowrap items-center justify-start sm:justify-center gap-3 mb-12 overflow-x-auto pb-2 -mx-2 px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {GALLERY_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`inline-flex shrink-0 whitespace-nowrap items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-[#3F6A80] text-white shadow-md shadow-[#3F6A80]/20"
                  : "bg-white text-[#14120f] border border-gray-200 hover:border-[#3F6A80]/40"
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-semibold ${
                  isActive
                    ? "bg-white text-[#3F6A80]"
                    : "bg-[#3F6A80] text-white"
                }`}
              >
                {cat.items.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Bento / Masonry Grid (no cropping, preserves natural aspect ratios) */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {activeCategory.items.map((item, idx) => (
          <div
            key={`${activeCategory.id}-${idx}`}
            className="break-inside-avoid rounded-2xl overflow-hidden shadow-md bg-[#EFECE6] group"
          >
            {item.type === "video" ? (
              <video
                src={item.videoSrc}
                controls
                playsInline
                preload="metadata"
                aria-label={item.alt}
                className="w-full h-auto block"
              />
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full h-auto block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
