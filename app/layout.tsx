import type { Metadata, Viewport } from "next";
import { Anton, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { site, socials } from "@/data/content";
import { siteUrl } from "@/lib/site";
import Providers from "@/components/layout/Providers";
import Navbar from "@/components/layout/Navbar";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.seoTitle, template: "%s | Elite Verse Agency" },
  description: site.seoDescription,
  applicationName: "Elite Verse Agency",
  authors: [{ name: "Elite Verse Agency", url: siteUrl }],
  creator: "Elite Verse Agency",
  keywords: [
    "Elite Verse Agency",
    "digital agency",
    "web design agency",
    "custom software development",
    "SaaS development",
    "AI automation",
    "business development",
    "growth marketing",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Elite Verse Agency",
    title: site.seoTitle,
    description: site.seoDescription,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Elite Verse Agency. Build. Grow. Automate.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seoTitle,
    description: site.seoDescription,
    images: ["/twitter-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#080e19",
};

// Structured data so search engines connect the agency to this site and its profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#org`,
      name: "Elite Verse Agency",
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      description: site.seoDescription,
      email: `mailto:${site.email}`,
      sameAs: socials
        .filter((s) => !s.href.includes("wa.me"))
        .map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Elite Verse Agency",
      description: site.seoDescription,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#org` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
