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
  title: { default: site.seoTitle, template: "%s | Shaheer Aamir" },
  description: site.seoDescription,
  applicationName: "Shaheer Aamir",
  authors: [{ name: "Shaheer Aamir", url: siteUrl }],
  creator: "Shaheer Aamir",
  keywords: [
    "Shaheer Aamir",
    "Shaheer Aamir portfolio",
    "Shaheer Aamir developer",
    "software developer",
    "custom software development",
    "SaaS development",
    "web design",
    "AI automation",
    "workflow automation",
    "business development",
    "remote software developer",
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
    siteName: "Shaheer Aamir",
    title: site.seoTitle,
    description: site.seoDescription,
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Shaheer Aamir, software developer and founder. Software Development, Web Design & AI.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seoTitle,
    description: site.seoDescription,
    images: ["/twitter-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

// Structured data so search engines connect the name "Shaheer Aamir" to this site and his profiles.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Shaheer Aamir",
      givenName: "Shaheer",
      familyName: "Aamir",
      url: siteUrl,
      image: `${siteUrl}/opengraph-image.png`,
      jobTitle: "Software Developer and Founder",
      description: site.seoDescription,
      email: `mailto:${site.email}`,
      nationality: "Pakistani",
      knowsAbout: [
        "Software Development",
        "SaaS Development",
        "Web Design",
        "AI Automation",
        "Workflow Automation",
        "Business Development",
        "Growth Strategy",
      ],
      sameAs: socials
        .filter((s) => !s.href.includes("wa.me"))
        .map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Shaheer Aamir",
      description: site.seoDescription,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#person` },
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
