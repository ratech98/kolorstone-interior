import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import AnimatedText from "@/components/AnimatedText";
import JsonLd from "@/components/JsonLd";
import ProjectGallery from "@/components/KeywordProjectGallery";
import { KEYWORD_SEO_PAGES, getKeywordSeo } from "@/lib/keyword-seo";
import { SITE } from "@/lib/site";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { trackEvent } from "@/lib/analytics";

type Props = {
  params: Promise<{ keyword: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return KEYWORD_SEO_PAGES.map((entry) => ({ keyword: entry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { keyword } = await params;
  const entry = getKeywordSeo(keyword);
  if (!entry) return {};

  const path = `/${entry.slug}`;
  return {
    title: entry.seoTitle,
    description: entry.seoDescription,
    keywords: [entry.keyword, SITE.name, "Thanjavur", "home interiors"],
    alternates: { canonical: path },
    openGraph: {
      title: entry.seoTitle,
      description: entry.seoDescription,
      url: path,
      type: "website",
    },
  };
}

export default async function KeywordSeoPage({ params }: Props) {
  const { keyword } = await params;
  const entry = getKeywordSeo(keyword);
  if (!entry) notFound();

  const path = `/${entry.slug}`;

  return (
    <main
      id="main"
      className="min-h-screen bg-[#FAFAFA] font-satoshi flex flex-col pt-32 sm:pt-32 lg:pt-36 pb-20 lg:pb-24"
    >
      <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-16 items-start">
          {/* Orientation-Aware 3-Image Gallery */}
          <div className="w-full lg:w-1/2">
            <ProjectGallery images={entry.images} />
          </div>

          {/* Content: Title, Description, Highlights & Enquiry Button */}
          <div className="w-full lg:w-1/2 flex flex-col gap-5 sm:gap-6 lg:pt-4">
            <AnimatedText animateOnLoad={true}>
              <div className="inline-block px-4 py-1.5 rounded-full bg-[#3F6A80]/10 text-[#3F6A80] text-xs sm:text-sm font-semibold tracking-wider uppercase self-start">
                {entry.badge}
              </div>
            </AnimatedText>

            <AnimatedText animateOnLoad={true} delay={0.1}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#14120f] leading-tight">
                {entry.title}
              </h1>
            </AnimatedText>

            <AnimatedText animateOnLoad={true} delay={0.2}>
              <p className="text-base md:text-lg text-[#5E5E5E] leading-relaxed">
                {entry.description}
              </p>
            </AnimatedText>

            <AnimatedText animateOnLoad={true} delay={0.25}>
              <ul className="flex flex-col gap-3 pt-1">
                {entry.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[#5E5E5E] text-sm md:text-base"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#3F6A80] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedText>

            <AnimatedText animateOnLoad={true} delay={0.3}>
              <div className="pt-2 sm:pt-4" >
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                
                >
                  <span className="inline-flex justify-center bg-[#3F6A80] text-white px-8 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-[#2e4d5d] transition w-full shadow-lg lg:shadow-none">
                    ENQUIRY NOW
                  </span>
                </a>
                {/* <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#3F6A80] text-white font-semibold text-sm md:text-base tracking-wide hover:bg-[#325567] transition-colors shadow-lg shadow-[#3F6A80]/20"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link> */}
              </div>
            </AnimatedText>
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: entry.title, path },
          ]),
          serviceSchema(entry.title, entry.description, path, [
            "Thanjavur",
            "Trichy",
            "Kumbakonam",
          ]),
        ]}
      />
    </main>
  );
}
