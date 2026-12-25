"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/lib/data";
import { motion, useTransform, MotionValue } from "framer-motion";

const MobileWorkCard = ({
  project,
  i,
  progress,
  range,
  targetScale,
  hideButton,
}: {
  project: Project;
  i: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  hideButton?: boolean;
}) => {
  const containerRef = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);
  const opacity = useTransform(progress, range, [1, 0.95]);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (project.imgs.length <= 1) return;
    
    const randomStart = Math.floor(Math.random() * Math.min(3, project.imgs.length));
    setCurrentIndex(randomStart);

    const intervalTime = 4000 + Math.random() * 2000;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const max = Math.min(3, project.imgs.length);
        if (max <= 1) return 0;
        let nextIndex;
        do {
          nextIndex = Math.floor(Math.random() * max);
        } while (nextIndex === prev);
        return nextIndex;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [project.imgs.length]);

  const href = project.tabId ? `/services?tab=${project.tabId}` : "/services";

  return (
    <div
      ref={containerRef}
      className=" flex items-start justify-center sticky top-[14%] md:top-[10%]"
    >
      <motion.div
        style={{
          scale,
          opacity,
          top: `${i * 24}px`,
        }}
        className="relative w-full max-w-6xl h-[50vh] sm:h-[60vh] bg-white rounded-3xl overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.15)] origin-top flex flex-col"
      >
        <Link href={href} className="flex flex-col w-full h-full">
          <div className="w-full h-full relative bg-gray-200">
            {project.imgs.slice(0, 3).map((img, idx) => (
              <Image
                key={idx}
                src={img}
                alt={`${project.alt || project.name} - View ${idx + 1}`}
                fill
                className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${
                  idx === currentIndex ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          <div className="w-full p-6 sm:p-8 flex flex-col justify-center bg-white z-10 h-fit">
            <h3 className="text-2xl sm:text-3xl font-serif text-[#14120f] mb-2 sm:mb-3">
              {project.cat}
            </h3>
            <p className="text-[#5E5E5E] text-sm sm:text-base leading-relaxed line-clamp-3">
              {project.desc ||
                "Experience beautifully crafted spaces that blend functionality, elegance, and distinct personal style."}
            </p>
          </div>
        </Link>
      </motion.div>
    </div>
  );
};

export default MobileWorkCard;
