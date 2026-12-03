import type { SupportedLang } from "./aiKnowledge";

export interface LiveSeoScanResult {
  ok: boolean;
  url: string;
  finalUrl?: string;
  status?: number;
  responseTimeMs?: number;
  title?: string;
  titleLength?: number;
  metaDescription?: string;
  metaDescLength?: number;
  h1Count?: number;
  firstH1?: string;
  canonical?: string;
  robotsMeta?: string;
  hasViewport?: boolean;
  schemaCount?: number;
  imageCount?: number;
  missingAltCount?: number;
  score?: number;
  issues: string[];
  passes: string[];
  error?: string;
}

const PRIVATE_HOST_PATTERNS = [
  /^localhost$/i,
  /\.local$/i,
  /\.internal$/i,
  /^127\./,
  /^10\./,
  /^0\./,
  /^169\.254\./,
  /^192\.168\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^::1$/,
  /^fc00:/i,
  /^fd00:/i,
  /^fe80:/i,
];

export function isSafePublicHost(hostname: string): boolean {
  const clean = hostname.replace(/^\[|\]$/g, "").trim();
  if (!clean || !clean.includes(".")) return false;
  return !PRIVATE_HOST_PATTERNS.some((pattern) => pattern.test(clean));
}

export function extractUrlFromText(text: string): string | null {
  const fullUrlMatch = text.match(/https?:\/\/[^\s<>"{}|\\^`[\]]+/i);
  if (fullUrlMatch) {
    return fullUrlMatch[0].replace(/[.,!?;:)'"]+$/, "");
  }

  const domainMatch = text.match(
    /\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:com|net|org|io|bd|co|ai|dev|app|in|uk|us|ca|au|ae|shop|store|info|biz)(?:\/[^\s<>"{}|\\^`[\]]*)?/i
  );
  if (domainMatch) {
    const candidate = domainMatch[0].replace(/[.,!?;:)'"]+$/, "");
    if (!candidate.includes("@")) {
      return `https://${candidate}`;
    }
  }

  return null;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, " "));
}

function extractMetaContent(html: string, attrName: string, attrValue: string): string {
  const regex1 = new RegExp(
    `<meta[^>]*${attrName}=["']${attrValue}["'][^>]*content=["']([^"']*)["'][^>]*>`,
    "i"
  );
  const regex2 = new RegExp(
    `<meta[^>]*content=["']([^"']*)["'][^>]*${attrName}=["']${attrValue}["'][^>]*>`,
    "i"
  );
  const match = html.match(regex1) || html.match(regex2);
  return match?.[1] ? decodeHtmlEntities(match[1]) : "";
}

export async function runLiveSeoScan(rawUrl: string): Promise<LiveSeoScanResult> {
  let normalized = rawUrl.trim();
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = `https://${normalized}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return {
      ok: false,
      url: rawUrl,
      issues: [],
      passes: [],
      error: "Invalid URL format.",
    };
  }

  if (!["http:", "https:"].includes(parsed.protocol) || !isSafePublicHost(parsed.hostname)) {
    return {
      ok: false,
      url: normalized,
      issues: [],
      passes: [],
      error: "Only valid public http/https website URLs can be scanned.",
    };
  }

  const startedAt = Date.now();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(parsed.toString(), {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": "HarunSEO-Agent/1.0 (+https://www.harunseo.com)",
        Accept: "text/html,application/xhtml+xml",
      },
    });

    const responseTimeMs = Date.now() - startedAt;
    const html = await res.text();

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch?.[1] ? stripTags(titleMatch[1]) : "";
    const metaDescription = extractMetaContent(html, "name", "description");
    const robotsMeta = extractMetaContent(html, "name", "robots");
    const viewportMeta = extractMetaContent(html, "name", "viewport");

    const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
    const h1Count = h1Matches.length;
    const firstH1 = h1Matches[0]?.[1] ? stripTags(h1Matches[0][1]) : "";

    const canonicalMatch =
      html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/i) ||
      html.match(/<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["'][^>]*>/i);
    const canonical = canonicalMatch?.[1] ? canonicalMatch[1].trim() : "";

    const schemaMatches = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>/gi) || [];
    const schemaCount = schemaMatches.length;

    const imgTags = html.match(/<img\b[^>]*>/gi) || [];
    const imageCount = imgTags.length;
    const missingAltCount = imgTags.filter((tag) => {
      const altMatch = tag.match(/\balt=["']([^"']*)["']/i);
      return !altMatch || !altMatch[1].trim();
    }).length;

    const issues: string[] = [];
    const passes: string[] = [];
    let score = 100;

    if (!res.ok) {
      issues.push(`HTTP status returned ${res.status} (should be 200 OK).`);
      score -= 25;
    } else {
      passes.push(`HTTP 200 OK (${responseTimeMs}ms TTFB).`);
    }

    if (!title) {
      issues.push("Missing <title> tag.");
      score -= 18;
    } else if (title.length < 25 || title.length > 65) {
      issues.push(`Title length is ${title.length} chars (recommended: 30–60 chars).`);
      score -= 7;
    } else {
      passes.push(`Title tag optimized (${title.length} chars).`);
    }

    if (!metaDescription) {
      issues.push("Missing <meta name='description'> tag.");
      score -= 15;
    } else if (metaDescription.length < 70 || metaDescription.length > 165) {
      issues.push(`Meta description is ${metaDescription.length} chars (ideal: 120–160 chars).`);
      score -= 6;
    } else {
      passes.push(`Meta description optimized (${metaDescription.length} chars).`);
    }

    if (h1Count === 0) {
      issues.push("Missing <h1> heading tag.");
      score -= 15;
    } else if (h1Count > 1) {
      issues.push(`Found ${h1Count} <h1> tags (recommended: 1 clear primary <h1>).`);
      score -= 6;
    } else {
      passes.push("Single primary <h1> heading present.");
    }

    if (!canonical) {
      issues.push("Missing <link rel='canonical'> tag (risk of duplicate URL indexing).");
      score -= 10;
    } else {
      passes.push("Canonical tag configured.");
    }

    if (/noindex/i.test(robotsMeta)) {
      issues.push(`Robots tag contains 'noindex' (${robotsMeta}) — blocks Google ranking!`);
      score -= 25;
    }

    if (!viewportMeta) {
      issues.push("Missing mobile viewport meta tag.");
      score -= 8;
    } else {
      passes.push("Mobile viewport configured.");
    }

    if (schemaCount === 0) {
      issues.push("No JSON-LD Structured Data (Schema.org) detected.");
      score -= 8;
    } else {
      passes.push(`${schemaCount} JSON-LD Schema block(s) detected.`);
    }

    if (missingAltCount > 0) {
      issues.push(`${missingAltCount} of ${imageCount} <img> tag(s) missing descriptive alt text.`);
      score -= Math.min(10, missingAltCount * 2);
    } else if (imageCount > 0) {
      passes.push(`All ${imageCount} image(s) include alt attributes.`);
    }

    score = Math.max(0, Math.min(100, score));

    return {
      ok: true,
      url: parsed.toString(),
      finalUrl: res.url || parsed.toString(),
      status: res.status,
      responseTimeMs,
      title,
      titleLength: title.length,
      metaDescription,
      metaDescLength: metaDescription.length,
      h1Count,
      firstH1,
      canonical,
      robotsMeta,
      hasViewport: Boolean(viewportMeta),
      schemaCount,
      imageCount,
      missingAltCount,
      score,
      issues,
      passes,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch target URL.";
    return {
      ok: false,
      url: parsed.toString(),
      issues: [],
      passes: [],
      error: message.includes("abort")
        ? "Website timed out (>8s) or blocked automated scanning."
        : "Could not scan the site directly (target may restrict server fetches).",
    };
  } finally {
    clearTimeout(timeout);
  }
}

export function formatSeoScanReply(scan: LiveSeoScanResult, lang: SupportedLang): string {
  const isBn = lang === "bn";

  if (!scan.ok) {
    if (isBn) {
      return `⚠️ **${scan.url}** সরাসরি স্ক্যান করা যায়নি (${scan.error})\n\nআপনি **Book Free Audit** বাটনে ক্লিক করে আপনার URL ও ইমেইল দিন অথবা WhatsApp (+880 1972-835738)-এ পাঠান — Md. Harun or Roshid ম্যানুয়ালি ফুল Technical ও On-Page SEO অডিট করে রিপোর্ট দেবেন!`;
    }
    return `⚠️ Could not scan **${scan.url}** directly (${scan.error}).\n\nClick **Book Free Audit** below or message Md. Harun or Roshid on WhatsApp (+880 1972-835738) for a full manual Technical & On-Page SEO Audit!`;
  }

  const issueLines =
    scan.issues.length > 0
      ? scan.issues.map((item) => `• ❌ ${item}`).join("\n")
      : isBn
      ? "• ✅ কোনো বড় টেকনিক্যাল বা অন-পেজ সমস্যা পাওয়া যায়নি!"
      : "• ✅ No major On-Page or Technical blockers detected!";

  const passLines =
    scan.passes.length > 0 ? scan.passes.slice(0, 4).map((p) => `• ✅ ${p}`).join("\n") : "";

  if (isBn) {
    return (
      `🔍 **লাইভ SEO অডিট রিপোর্ট: ${scan.finalUrl || scan.url}**\n` +
      `📊 **SEO হেলথ স্কোর:** ${scan.score}/100 (HTTP ${scan.status}, ${scan.responseTimeMs}ms)\n\n` +
      `• **Title:** ${scan.title ? `${scan.title} (${scan.titleLength} chars)` : "নেই ❌"}\n` +
      `• **Meta Description:** ${scan.metaDescription ? `${scan.metaDescLength} chars` : "নেই ❌"}\n` +
      `• **H1 ট্যাগ:** ${scan.h1Count}টি ${scan.firstH1 ? `("${scan.firstH1.slice(0, 60)}")` : ""}\n` +
      `• **Canonical:** ${scan.canonical ? "✅ সেট করা আছে" : "❌ নেই"}\n` +
      `• **JSON-LD Schema:** ${scan.schemaCount}টি\n\n` +
      `**যা ঠিক করতে হবে:**\n${issueLines}\n\n` +
      `${passLines ? `**ভালো দিক:**\n${passLines}\n\n` : ""}` +
      `💡 ডিপ Technical, Backlink ও Keyword গ্যাপ রিপোর্টের জন্য নিচের **Book Free Audit** বাটনে ক্লিক করুন অথবা WhatsApp (+880 1972-835738)-এ মেসেজ দিন!`
    );
  }

  return (
    `🔍 **Live SEO Audit Report: ${scan.finalUrl || scan.url}**\n` +
    `📊 **SEO Health Score:** ${scan.score}/100 (HTTP ${scan.status}, ${scan.responseTimeMs}ms)\n\n` +
    `• **Title:** ${scan.title ? `${scan.title} (${scan.titleLength} chars)` : "Missing ❌"}\n` +
    `• **Meta Description:** ${scan.metaDescription ? `${scan.metaDescLength} chars` : "Missing ❌"}\n` +
    `• **H1 Tags:** ${scan.h1Count} ${scan.firstH1 ? `("${scan.firstH1.slice(0, 60)}")` : ""}\n` +
    `• **Canonical:** ${scan.canonical ? "✅ Configured" : "❌ Missing"}\n` +
    `• **JSON-LD Schema:** ${scan.schemaCount} detected\n\n` +
    `**Priority Fixes:**\n${issueLines}\n\n` +
    `${passLines ? `**Passed Checks:**\n${passLines}\n\n` : ""}` +
    `💡 Want Md. Harun or Roshid's full manual Technical, Backlink & Keyword gap audit? Click **Book Free Audit** below or message WhatsApp (+880 1972-835738)!`
  );
}
