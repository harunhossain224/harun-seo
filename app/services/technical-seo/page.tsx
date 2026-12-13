import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute:
      "Technical SEO Services in Bangladesh | Fix Crawl & Indexing Errors — Harun SEO",
  },
  description:
    "Technical SEO services in Bangladesh — crawl-error and indexing fixes, Core Web Vitals, schema and site-architecture repair. Get a free manual SEO audit and a prioritised fix plan.",
  keywords: [
    "Technical SEO Services in Bangladesh",
    "Technical SEO Bangladesh",
    "Crawl Error Fix Bangladesh",
    "Indexing Fix Google Search Console",
    "Core Web Vitals Optimization Bangladesh",
    "SEO Audit Bangladesh",
  ],
  alternates: {
    canonical: "https://www.harunseo.com/services/technical-seo",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Technical SEO Services in Bangladesh | Fix Crawl & Indexing Errors — Harun SEO",
    description:
      "Technical SEO services in Bangladesh — crawl-error and indexing fixes, Core Web Vitals, schema and site-architecture repair. Get a free manual SEO audit and a prioritised fix plan.",
    images: ["/harun-seo.png"],
  },
  openGraph: {
    title:
      "Technical SEO Services in Bangladesh | Fix Crawl & Indexing Errors — Harun SEO",
    description:
      "Technical SEO services in Bangladesh — crawl-error and indexing fixes, Core Web Vitals, schema and site-architecture repair. Get a free manual SEO audit and a prioritised fix plan.",
    url: "https://www.harunseo.com/services/technical-seo",
    siteName: "Harun SEO",
    type: "website",
    images: [
      {
        url: "/harun-seo.png",
        width: 1200,
        height: 1500,
        alt: "Harun SEO - Md. Harun or Roshid SEO Specialist & Senior Executive in Bangladesh",
      },
    ],
  },
};

const included = [
  {
    title: "Full technical audit",
    description:
      "Crawl, indexation, robots.txt, sitemap, canonicals, redirects, duplicate content.",
  },
  {
    title: "Crawl & indexing fixes",
    description:
      "\"Discovered – currently not indexed\" and \"Crawled – currently not indexed\" diagnosis and repair, with GSC re-check.",
  },
  {
    title: "Core Web Vitals",
    description:
      "LCP, INP and CLS improvements: image formats/sizes, render-blocking code, server response.",
  },
  {
    title: "Site architecture",
    description:
      "Shallow click depth, internal-link structure, orphan pages.",
  },
  {
    title: "Schema markup",
    description:
      "Service / FAQ / LocalBusiness / Product JSON-LD where it fits, validated in Rich Results Test.",
  },
  {
    title: "Monthly monitoring",
    description:
      "GSC watch for new crawl errors, index drops and CWV regressions.",
  },
];

const process = [
  {
    title: "Free manual audit",
    description:
      "I check your site's technical health and GSC indexing status.",
  },
  {
    title: "Prioritised fix list",
    description:
      "Critical (indexing blockers) first, then Moderate, then Low.",
  },
  {
    title: "Fixes implemented",
    description:
      "With your developer / CMS, or guided step-by-step.",
  },
  {
    title: "Verification in GSC",
    description: "Indexing and CWV re-checked after the fix.",
  },
];

const whoFor = [
  "Bangladesh businesses whose pages are not appearing in Google at all.",
  "WordPress / Shopify / e-commerce sites with crawl errors after a redesign or migration.",
  "Sites with good content but flat traffic — the usual sign of a technical blocker.",
];

const faqs = [
  {
    question:
      "How is this different from your Technical SEO Audit blog post?",
    answer:
      "The post is a checklist you can follow yourself; this service is me doing the audit and the fixes for your site, in priority order.",
  },
  {
    question: "How long before crawl/indexing fixes show in GSC?",
    answer:
      "Usually 2–4 weeks after the fix, depending on crawl budget and site size.",
  },
  {
    question: "Do you work on WordPress and Shopify?",
    answer:
      "Yes — WordPress, Shopify and custom sites; fixes are adapted to the CMS.",
  },
  {
    question: "Will you change my content or design?",
    answer:
      "No — technical fixes only, unless a content/duplicate issue is itself the blocker.",
  },
  {
    question: "What do I get first?",
    answer:
      "A free manual audit of technical health, GSC indexing, canonicals, sitemap/robots and page speed — then a fix plan and quote.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.harunseo.com/services/technical-seo#service",
  name: "Technical SEO Services in Bangladesh",
  serviceType: "Technical SEO",
  url: "https://www.harunseo.com/services/technical-seo",
  description:
    "Technical SEO services in Bangladesh — crawl-error and indexing fixes, Core Web Vitals, schema and site-architecture repair. Get a free manual SEO audit and a prioritised fix plan.",
  areaServed: { "@type": "Country", name: "Bangladesh" },
  provider: {
    "@type": "Person",
    name: "Md. Harun or Roshid",
    url: "https://www.harunseo.com/about",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.harunseo.com/services/technical-seo#faq",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function TechnicalSeoPage() {
  return (
    <main className="min-h-screen dark:bg-[#092328] bg-[#f4f8f7] dark:text-gray-100 text-[#092328] flex flex-col overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 relative overflow-hidden">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <li>
                <Link href="/" className="hover:text-[#2A835F] dark:hover:text-[#8BBB92] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3" />
              </li>
              <li>
                <Link href="/#services" className="hover:text-[#2A835F] dark:hover:text-[#8BBB92] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <ChevronRight className="w-3 h-3" />
              </li>
              <li className="font-semibold text-gray-700 dark:text-gray-200">
                Technical SEO
              </li>
            </ol>
          </nav>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/50 mb-5">
            <Wrench className="w-3.5 h-3.5" /> Technical SEO
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Technical SEO Services in Bangladesh
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mb-8">
            Your content and backlinks cannot rank if Google cannot crawl or
            index your pages. I find the technical errors blocking your site —
            crawl errors, &lsquo;Discovered – currently not indexed&rsquo;
            pages, slow Core Web Vitals, broken canonicals and missing schema
            — fix them in priority order, and prove the fix in Search Console.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/#audit-form"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2A835F] hover:bg-[#1F6B4B] text-white font-semibold transition-colors"
            >
              Get a Free Technical SEO Audit <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/8801972835738"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-emerald-600/40 text-emerald-700 dark:text-emerald-300 font-semibold hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp: +880 1972-835738
            </a>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10">
            {"What's included"}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {included.map((item) => (
              <div
                key={item.title}
                className="p-6 sm:p-8 rounded-3xl border border-emerald-900/10 dark:border-white/10 bg-white dark:bg-[#0B2F36]/60 shadow-sm hover:shadow-md transition-shadow"
              >
                <CheckCircle2 className="w-6 h-6 text-[#2A835F] dark:text-[#8BBB92] mb-4" />
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-gray-600 dark:text-gray-300 leading-relaxed">
            Prefer to check it yourself first? Start with the audit guide —{" "}
            <Link
              href="/blog/technical-seo-audit-checklist-fix-crawl-errors"
              className="font-semibold text-[#2A835F] dark:text-[#8BBB92] hover:underline"
            >
              see the full audit checklist
            </Link>{" "}
            — or read{" "}
            <Link
              href="/blog/fix-discovered-currently-not-indexed-gsc-errors"
              className="font-semibold text-[#2A835F] dark:text-[#8BBB92] hover:underline"
            >
              Discovered – currently not indexed, explained
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-20 bg-white/60 dark:bg-[#0B2F36]/40">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10">
            Process
          </h2>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <li
                key={step.title}
                className="p-6 rounded-3xl border border-emerald-900/10 dark:border-white/10 bg-white dark:bg-[#092328]/70"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#2A835F] text-white font-bold mb-4">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it is for + pricing */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">
            Who it is for
          </h2>
          <ul className="space-y-4 mb-10">
            {whoFor.map((item) => (
              <li key={item} className="flex items-start gap-3 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                <CheckCircle2 className="w-5 h-5 mt-1 shrink-0 text-[#2A835F] dark:text-[#8BBB92]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Pricing depends on site size and error count — see{" "}
            <Link
              href="/blog/how-much-does-seo-cost-in-bangladesh"
              className="font-semibold text-[#2A835F] dark:text-[#8BBB92] hover:underline"
            >
              How Much Does SEO Cost in Bangladesh?
            </Link>{" "}
            for typical ranges, then request a free audit for an exact quote.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-20 bg-white/60 dark:bg-[#0B2F36]/40 scroll-mt-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 sm:p-8 rounded-3xl border border-emerald-900/10 dark:border-white/10 bg-white dark:bg-[#092328]/70"
              >
                <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0B2F36] dark:bg-[#0B2F36]/80 border border-emerald-900/30 p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Find out what is blocking your pages
            </h2>
            <p className="text-emerald-100/80 leading-relaxed max-w-2xl mx-auto mb-8">
              Start with a free manual audit of technical health, GSC
              indexing, canonicals, sitemap/robots and page speed — then a
              prioritised fix plan and quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/#audit-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2A835F] hover:bg-[#1F6B4B] text-white font-semibold transition-colors"
              >
                Get a Free Technical SEO Audit <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/8801972835738"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-emerald-300/40 text-emerald-100 font-semibold hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp: +880 1972-835738
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
