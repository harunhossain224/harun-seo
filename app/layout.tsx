import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import AIChatWidget from "@/components/AIChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#092328",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.harunseo.com"),
  title: {
    default: "Md. Harun or Roshid (Harun SEO) - SEO Expert in Bangladesh",
    template: "%s | Harun SEO",
  },
  description:
    "Md. Harun or Roshid (Harun SEO) — Best SEO Expert in Bangladesh & Senior SEO Specialist in Dhaka at ScaleUP Ads Agency. 5+ years providing SEO services in Bangladesh - technical, local, e-commerce & AI-first GEO for small businesses. Get a free SEO audit.",
  keywords: [
    "SEO Expert in Bangladesh",
    "Best SEO Expert in Bangladesh",
    "SEO Expert in Dhaka",
    "SEO Services in Bangladesh", "Best SEO Services in Bangladesh", "SEO Packages in Bangladesh", "SEO for Small Business in Bangladesh", "Technical SEO Expert in Bangladesh", "Local SEO Expert in Bangladesh", "Google Maps SEO Service Bangladesh", "On-Page SEO Services in Bangladesh", "Ecommerce SEO Expert Bangladesh", "Shopify SEO Services Bangladesh", "WordPress SEO Expert in Bangladesh", "ChatGPT SEO Service", "SEO Backlink Service Bangladesh", "Guest Posting Service Bangladesh", "YouTube SEO Expert in Bangladesh", "SEO Audit Service in Bangladesh", "Website SEO Audit Bangladesh", "Monthly SEO Packages Bangladesh",
    "Local SEO Services in Bangladesh",
    "E-commerce SEO Services Bangladesh",
    "Harun SEO",
    "Md. Harun or Roshid",
    "SEO Specialist in Dhaka",
    "Technical SEO Consultant Bangladesh",
    "On-Page SEO Expert Bangladesh",
    "White-Hat Link Building Specialist",
    "Local SEO Expert Bangladesh",
    "Google Maps 3-Pack SEO",
    "AI SEO & GEO Consultant",
    "Generative Engine Optimization GEO",
    "Shopify SEO Expert Bangladesh",
    "WordPress Technical SEO Expert",
    "Affordable SEO Services Bangladesh",
    "Free Technical SEO Audit",
    "Hire SEO Expert Bangladesh",
    "ScaleUP Ads Agency",
    "harunseo.com",
  ],
  authors: [{ name: "Md. Harun or Roshid", url: "https://www.harunseo.com" }],
  creator: "Md. Harun or Roshid",
  publisher: "Md. Harun or Roshid",
  alternates: {
    canonical: "https://www.harunseo.com",
  },
  openGraph: {
    title: "Md. Harun or Roshid (Harun SEO) - SEO Expert in Bangladesh",
    description:
      "Md. Harun or Roshid (Harun SEO) — Best SEO Expert in Bangladesh & Senior SEO Specialist in Dhaka at ScaleUP Ads Agency. 5+ years providing SEO services in Bangladesh - technical, local, e-commerce & AI-first GEO for small businesses. Get a free SEO audit.",
    url: "https://www.harunseo.com",
    siteName: "Harun SEO — Md. Harun or Roshid | SEO Expert in Bangladesh",
    locale: "en_US",
    type: "profile",
    images: [
      {
        url: "/harun-seo.png",
        width: 1200,
        height: 1500,
        alt: "Harun SEO — Md. Harun or Roshid, SEO Expert & Technical SEO Specialist in Bangladesh",
      },
      {
        url: "/md-harun-or-roshid.png",
        width: 1200,
        height: 1500,
        alt: "Md. Harun or Roshid — Senior SEO Specialist in Bangladesh",
      },
      {
        url: "/harun.png",
        width: 1200,
        height: 1500,
        alt: "Md. Harun or Roshid (Harun SEO) Official Profile Photo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Harun or Roshid (Harun SEO) - SEO Expert in Bangladesh",
    description:
      "Md. Harun or Roshid (Harun SEO) — Best SEO Expert in Bangladesh & Senior SEO Specialist in Dhaka at ScaleUP Ads Agency. 5+ years providing SEO services in Bangladesh - technical, local, e-commerce & AI-first GEO for small businesses. Get a free SEO audit.",
    images: ["/harun-seo.png"],
    creator: "@harunseo",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.harunseo.com/#person",
      name: "Md. Harun or Roshid",
      alternateName: [
        "Harun SEO",
        "Md Harun or Roshid",
        "Md Harun or Roshid SEO",
        "Harun Roshid SEO",
      ],
      url: "https://www.harunseo.com",
      image: {
        "@type": "ImageObject",
        "@id": "https://www.harunseo.com/#personimage",
        url: "https://www.harunseo.com/harun-seo.png",
        contentUrl: "https://www.harunseo.com/harun-seo.png",
        caption: "Md. Harun or Roshid (Harun SEO) — Senior SEO Specialist in Bangladesh",
        name: "Harun SEO — Md. Harun or Roshid Official Profile Photo",
        description: "Official profile photo of Md. Harun or Roshid (Harun SEO), Senior Technical SEO Specialist & AI-First GEO Consultant at ScaleUP Ads Agency.",
        width: 1200,
        height: 1500,
      },
      jobTitle: "Senior SEO Specialist & Technical SEO Consultant",
      worksFor: {
        "@type": "Organization",
        name: "ScaleUP Ads Agency",
        url: "https://www.harunseo.com",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "Bangladesh",
      },
      email: "harunsha197@gmail.com",
      telephone: "+8801972835738",
      sameAs: [
        "https://www.harunseo.com",
        "https://github.com/harunhossain224",
        "https://wa.me/8801972835738",
        "mailto:harunsha197@gmail.com",
      ],
      knowsAbout: [
        "Search Engine Optimization (SEO)",
        "Technical SEO",
        "On-Page SEO",
        "Semantic SEO",
        "Generative Engine Optimization (GEO)",
        "Link Building",
        "Local SEO",
        "Google Business Profile Optimization",
        "Shopify SEO",
        "WordPress SEO",
        "Google Search Console",
        "Keyword Research",
        "SEO Audit",
      ],
      description:
        "Md. Harun or Roshid (Harun SEO) is a Senior SEO Specialist in Bangladesh with 5+ years of practical experience driving organic search visibility, Technical SEO, On-Page optimization, and white-hat authority backlinks.",
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.harunseo.com/#harunseophoto",
      url: "https://www.harunseo.com/harun-seo.png",
      contentUrl: "https://www.harunseo.com/harun-seo.png",
      name: "Harun SEO - Md. Harun or Roshid SEO Specialist in Bangladesh",
      caption: "Md. Harun or Roshid (Harun SEO) Senior Technical SEO Specialist",
      keywords: "Harun SEO, Md. Harun or Roshid, SEO Expert in Bangladesh, Technical SEO Specialist",
      author: {
        "@id": "https://www.harunseo.com/#person",
      },
      representativeOfPage: true,
      width: 1200,
      height: 1500,
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.harunseo.com/#mdharunphoto",
      url: "https://www.harunseo.com/md-harun-or-roshid.png",
      contentUrl: "https://www.harunseo.com/md-harun-or-roshid.png",
      name: "Md. Harun or Roshid - Senior SEO Specialist",
      caption: "Md. Harun or Roshid Official SEO Portfolio Photo",
      keywords: "Md. Harun or Roshid, Harun SEO, SEO Specialist Bangladesh, On-Page SEO Expert",
      author: {
        "@id": "https://www.harunseo.com/#person",
      },
      representativeOfPage: true,
      width: 1200,
      height: 1500,
    },
    {
      "@type": "WebSite",
      "@id": "https://www.harunseo.com/#website",
      url: "https://www.harunseo.com",
      name: "Harun SEO — Md. Harun or Roshid Portfolio",
      alternateName: "Harun SEO",
      publisher: {
        "@id": "https://www.harunseo.com/#person",
      },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://www.harunseo.com/#profilepage",
      url: "https://www.harunseo.com",
      name: "Harun SEO — Md. Harun or Roshid Official Profile",
      isPartOf: {
        "@id": "https://www.harunseo.com/#website",
      },
      about: {
        "@id": "https://www.harunseo.com/#person",
      },
      mainEntity: {
        "@id": "https://www.harunseo.com/#person",
      },
      primaryImageOfPage: {
        "@id": "https://www.harunseo.com/#personimage",
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.harunseo.com/#service",
      name: "Harun SEO — Professional SEO Services",
      url: "https://www.harunseo.com",
      telephone: "+8801972835738",
      email: "harunsha197@gmail.com",
      priceRange: "$$",
      image: "https://www.harunseo.com/harun-seo.png",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      founder: {
        "@id": "https://www.harunseo.com/#person",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SEO Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Technical SEO Audit & Crawl Error Fixes",
              description: "Comprehensive technical SEO analysis, crawl budget optimization, canonical and indexing resolution.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "High-Authority Link Building & Outreach",
              description: "Manual white-hat backlink acquisition, niche guest posting, profile links, and high-impact Tiered link building.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "On-Page SEO & Semantic Optimization",
              description: "Title tags, meta descriptions, heading hierarchy (H1-H3), search-intent content tuning, image alt optimization, and semantic internal linking.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI-First SEO & Generative Engine Optimization (GEO)",
              description: "Optimizing website entities for ChatGPT Search, Google Gemini AI Overviews (AIO), and Perplexity citations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Local SEO & Google Maps Optimization",
              description: "Google Business Profile (GBP) ranking, local citation building, and geo-targeted landing page SEO.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.harunseo.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What SEO services do you provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "I specialize in end-to-end SEO solutions including Technical SEO analysis, On-Page metadata & heading optimization, High-Quality manual backlink building, Keyword Research & Search Intent mapping, Competitor analysis, Local SEO & Google Business Profile optimization, and comprehensive SEO audits.",
          },
        },
        {
          "@type": "Question",
          name: "How long does SEO take to show ranking results?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Technical crawl and indexing fixes usually reflect in Google Search Console within 2 to 4 weeks. Organic traffic growth and top keyword rank improvements typically manifest within 3 to 6 months depending on your industry competition and existing website authority.",
          },
        },
        {
          "@type": "Question",
          name: "Do you use PBNs or automated backlink software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No, absolutely not. I follow a strict ethical white-hat policy: ZERO PBNs (Private Blog Networks), zero automated link spam, and zero link farms. Every backlink is manually acquired through Web 2.0, high-DA profile building, niche citations, and contextual outreach.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer monthly SEO retainers & management?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Monthly SEO management includes continuous Google Search Console monitoring, ongoing backlink acquisition, rank position tracking, indexing error resolution, and detailed monthly analytics reports.",
          },
        },
        {
          "@type": "Question",
          name: "What is included in your free SEO audit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The free manual SEO audit examines your website's technical health, Google Search Console indexing status, canonical tags, sitemap/robots.txt configurations, metadata optimization, page speed bottlenecks, and backlink authority compared to top competitors.",
          },
        },
        {
          "@type": "Question",
          name: "Can you optimize local businesses for Google Map Pack?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. I optimize Google Business Profiles (GBP), establish NAP (Name, Address, Phone) consistency across verified web directories, build local citations, and target geo-specific search keywords.",
          },
        },
        {
          "@type": "Question",
          name: "Can you work with international clients outside Bangladesh?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! I routinely work with international clients and agencies across the United States (USA), United Kingdom (UK), Australia, Canada, Europe, UAE, and other global markets.",
          },
        },
        {
          "@type": "Question",
          name: "How do we get started on an SEO project?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Simply fill out the Free SEO Audit Request form or send me a message on WhatsApp (+880 1972-835738). I will review your website and provide a customized SEO action plan and pricing proposal.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="dark:bg-[#092328] bg-[#f4f8f7] dark:text-gray-100 text-[#092328] min-h-screen selection:bg-[#2A835F] selection:text-white font-sans antialiased">
        <ThemeProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <AIChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
