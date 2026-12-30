"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import AnimatedText from "@/components/AnimatedText";
import { trackEvent } from "@/lib/analytics";
import { SITE } from "@/lib/site";

export default function VideoHero() {
  const [videoSrc, setVideoSrc] = useState<string>();

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const updateVideo = () =>
      setVideoSrc(
        desktopQuery.matches
          ? "/videos/hero-desktop.mp4"
          : "/videos/hero-mobile.mp4",
      );

    updateVideo();
    desktopQuery.addEventListener("change", updateVideo);
    return () => desktopQuery.removeEventListener("change", updateVideo);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-[#14120f] font-satoshi">
      {videoSrc && (
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Dark Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/55 lg:to-black/25 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-16 pt-28 pb-16 lg:py-24">
        <div className="max-w-2xl flex flex-col items-start text-left">
          <AnimatedText animateOnLoad={true}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80 mb-4">
              Kolorstones Home Interiors
            </p>
            <h1 className="text-[52px] lg:text-[94px] font-serif font-normal text-white leading-[1.05] mb-5 drop-shadow-lg">
              Interiors Built Around
              <br />
              <span className="italic text-[#8EC5DF]">How You Live.</span>
            </h1>
          </AnimatedText>

          <AnimatedText animateOnLoad={true} delay={0.15}>
            {/* <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/75 mb-3">
              Plan. Design. Execution.
            </p> */}
            <p className="text-white/90 text-base md:text-lg mb-8 max-w-md leading-relaxed drop-shadow-md">
              Interior designers in Thanjavur, Trichy &amp; Kumbakonam for homes
              and businesses.
            </p>
          </AnimatedText>

          <AnimatedText animateOnLoad={true} delay={0.4} className="w-full sm:w-auto">
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent({
                    action: "click",
                    category: "Hero CTA",
                    label: "Enquiry Now",
                  })
                }
                className="w-full sm:w-auto"
              >
                <span className="inline-flex justify-center bg-[#3F6A80] text-white px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-[#2e4d5d] transition w-full shadow-lg">
                  ENQUIRY NOW
                </span>
              </a>

              {/* <Link
                href="/services"
                onClick={() =>
                  trackEvent({
                    action: "click",
                    category: "Hero CTA",
                    label: "Gallery",
                  })
                }
                className="w-full sm:w-auto"
              >
                <span className="inline-flex justify-center border border-white/80 text-white bg-white/10 backdrop-blur-sm px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-white hover:text-[#14120f] transition w-full shadow-lg">
                  GALLERY
                </span>
              </Link> */}
            </div>
          </AnimatedText>
        </div>
      </div>
    </section>
  );
}
