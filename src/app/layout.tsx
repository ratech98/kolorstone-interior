import type { Metadata, Viewport } from "next";
import "./globals.css";

import { SITE } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import SiteNavbar from "@/components/SiteNavbar";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Floating from "@/components/Floating";
import { businessSchema, websiteSchema } from "@/lib/schema";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#14120f",
};

// import { getSEO } from "@/lib/seo";
// export const metadata: Metadata = getSEO("default");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* Basic SEO */}
        <meta charSet="UTF-8" />
        <meta
          name="description"
          content="Kolorstones Home Interiors is a Thanjavur interior design studio creating homes and workplaces that balance function, craft and personal style."
        />
        <meta
          name="keywords"
          content="interior designers in Thanjavur, best interior designers in Thanjavur, home interior designers in Thanjavur, modular kitchen in Thanjavur, modular kitchen designers in Thanjavur, bedroom interior design Thanjavur, wardrobe designers in Thanjavur, TV unit designers Thanjavur, false ceiling work in Thanjavur, pooja room design Thanjavur, living room interior Thanjavur, full home interior Thanjavur, turnkey interior contractors Thanjavur, office interior designers Thanjavur, interior design cost in Thanjavur, custom furniture makers Thanjavur, interior designers in Kumbakonam, interior designers in Trichy, interior designers in Tiruvarur, interior designers in Mayiladuthurai"
        />
        <meta name="author" content="Kolorstones Home Interiors" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="en-IN" />

        {/* Google Search Console */}
        <meta
          name="google-site-verification"
          content="VHjeo_1xy-GwSzIbkXRe88sg5T_s_i-f26Gpu5m5jm0"
        />

        {/* Canonical URL - Homepage */}
        <link rel="canonical" href="https://www.kolorstonesinteriorsthanjavur.com" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Interior Designers in Thanjavur, Trichy & Kumbakonam | Kolorstones"
        />
        <meta
          property="og:description"
          content="Kolorstones Home Interiors is a Thanjavur interior design studio creating homes and workplaces that balance function, craft and personal style."
        />
        <meta
          property="og:url"
          content="https://www.kolorstonesinteriorsthanjavur.com"
        />
        <meta property="og:site_name" content="Kolorstones Home Interiors" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://www.kolorstonesinteriorsthanjavur.com/logo.png"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Interior Designers in Thanjavur | Kolorstones"
        />
        <meta
          name="twitter:description"
          content="Kolorstones Home Interiors is a Thanjavur interior design studio creating homes and workplaces that balance function, craft and personal style."
        />
        <meta
          name="twitter:image"
          content="https://www.kolorstonesinteriorsthanjavur.com/logo.png"
        />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />

        {/* Font */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,300,400&display=swap"
          rel="stylesheet"
        />

        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>

      <body className="font-satoshi antialiased text-[#5E5E5E]">
        <a
          className="absolute -left-[9999px] top-2 z-[200] bg-primary text-white px-4 py-2 focus:left-2"
          href="#main"
        >
          Skip to content
        </a>

        <SiteNavbar />

        {children}

        <Footer />
        <Floating />
        <GoogleAnalytics />

        <JsonLd data={[businessSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
