"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_CATEGORIES } from "@/lib/gallery-data";

export default function GalleryClient() {
  const [activeId, setActiveId] = useState("all");
  const tabsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (tab && GALLERY_CATEGORIES.some((cat) => cat.id === tab)) {
      setActiveId(tab);
    }
  }, []);

  useEffect(() => {
    const activeBtn = tabsRef.current?.querySelector<HTMLButtonElement>(
      `[data-tab-id="${activeId}"]`
    );
    activeBtn?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeId]);

  const allItems = GALLERY_CATEGORIES.flatMap((cat) => cat.items);
  const tabs = [
    { id: "all", label: "All", items: allItems },
    ...GALLERY_CATEGORIES,
  ];

  const activeCategory =
    tabs.find((cat) => cat.id === activeId) ?? tabs[0];

  const scrollTabs = (direction: "left" | "right") => {
    tabsRef.current?.scrollBy({
      left: direction === "left" ? -260 : 260,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full">
      {/* Category Tabs with Desktop Left/Right Scroll Arrows */}
      <div className="relative flex items-center gap-2 mb-12">
        <button
          type="button"
          onClick={() => scrollTabs("left")}
          aria-label="Scroll categories left"
          className="hidden sm:inline-flex shrink-0 items-center justify-center w-9 h-9 rounded-full bg-white border border-gray-200 text-[#14120f] hover:border-[#3F6A80] hover:text-[#3F6A80] shadow-xs transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={tabsRef}
          className="flex flex-1 flex-nowrap items-center justify-start gap-3 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                data-tab-id={cat.id}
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

        <button
          type="button"
          onClick={() => scrollTabs("right")}
          aria-label="Scroll categories right"
          className="hidden sm:inline-flex shrink-0 items-center justify-center w-9 h-9 rounded-full bg-white border border-gray-200 text-[#14120f] hover:border-[#3F6A80] hover:text-[#3F6A80] shadow-xs transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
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
