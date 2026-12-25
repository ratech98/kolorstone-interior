"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq as FaqT } from "@/lib/data";
import AnimatedText from "@/components/AnimatedText";
import JsonLd from "./JsonLd";
import { faqSchema } from "@/lib/schema";

export default function Faq({
  faqs,
  title = "Frequently Asked Questions",
}: {
  faqs: FaqT[];
  title?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="bg-[#FAFAFA] py-24 px-6 font-satoshi">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <AnimatedText>
            <h2 className="text-4xl md:text-5xl font-serif text-[#14120f] mb-4">
              {title}
            </h2>
          </AnimatedText>
          <AnimatedText delay={0.15}>
            <p className="text-[#5E5E5E] text-lg max-w-2xl mx-auto font-light">
              Quick answers about our design process, materials, pricing, and
              timelines.
            </p>
          </AnimatedText>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((f, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={f.q}
                className="bg-white border border-gray-200/80 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer hover:bg-[#3F6A80]/[0.03] transition-colors"
                >
                  <span className="text-base md:text-lg font-medium text-[#14120f]">
                    {f.q}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? "bg-[#3F6A80] text-white rotate-180"
                        : "bg-[#3F6A80]/10 text-[#3F6A80]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 pt-1 text-[#5E5E5E] text-sm md:text-base leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}
