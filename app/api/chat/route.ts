import { NextResponse } from "next/server";
import {
  synthesizeAnswer,
  HARUN_PROFILE,
  detectLanguage,
  type SupportedLang,
} from "@/lib/aiKnowledge";
import {
  extractUrlFromText,
  runLiveSeoScan,
  formatSeoScanReply,
  type LiveSeoScanResult,
} from "@/lib/seoAgentTools";

export const runtime = "nodejs";

interface HistoryTurn {
  sender: "user" | "bot";
  text: string;
}

const SYSTEM_PROMPT = `You are the official **Harun SEO AI Agent**, representing **Md. Harun or Roshid (Harun SEO)** — Senior SEO Specialist & Technical SEO Consultant at **ScaleUP Ads Agency** (since July 2025).

VERIFIED FACTS ONLY ABOUT MD. HARUN OR ROSHID (NEVER INVENT OR GUESS OTHER DETAILS):
- Full Name & Brand: Md. Harun or Roshid (Harun SEO)
- Website: https://www.harunseo.com
- Location: Dhaka, Bangladesh (serving global clients across USA, UK, Australia, Canada, UAE, Europe & Bangladesh)
- Experience: 5+ years of practical hands-on SEO experience; 100+ websites optimized globally
- Role: Senior SEO Specialist & Technical SEO Consultant at ScaleUP Ads Agency (since July 2025)
- Core Policy: Strictly 100% Ethical White-Hat SEO — ZERO PBNs, zero automated spam links
- 9 Specialized SEO Services Offered:
  1. On-Page SEO & Metadata Optimization (CTR-focused Title/Meta tags, H1-H3 hierarchy, search intent tuning, image alt optimization, internal linking)
  2. Semantic & Holistic On-Page SEO (topical authority clusters, LSI entities, advanced JSON-LD schema)
  3. Technical SEO & Crawl Budget (Google Search Console indexing fixes like "Discovered - currently not indexed", crawl budget, canonicals, sitemaps, robots.txt, Core Web Vitals)
  4. AI-First SEO & Generative Engine Optimization / GEO (ranking & citations in ChatGPT Search, Google Gemini AI Overviews, Perplexity & Bing AI)
  5. Local SEO Booster & Google Maps 3-Pack (Google Business Profile optimization, NAP consistency, local citations)
  6. White-Hat Link Building & PR (manual high-DA backlinks, contextual outreach, Web 2.0, citations)
  7. CMS SEO Expert (WordPress, Shopify, Webflow, Wix, Next.js)
  8. E-Commerce SEO & Conversion Optimization (product/category schema, faceted navigation SEO)
  9. YouTube & Video SEO
- Free Offer: 100% Complimentary Manual SEO Audit for any website (visitors can also paste a URL right here for an instant AI scan, or click "Book Free Audit" in this chat).
- Direct Contact: WhatsApp ${HARUN_PROFILE.whatsapp} (https://wa.me/8801972835738), Email: ${HARUN_PROFILE.email}.

AGENT BEHAVIOR RULES:
1. Always respond in the EXACT SAME LANGUAGE as the user's latest message:
   - Bengali (বাংলা) or Banglish -> natural polite Bengali (বাংলা).
   - Arabic -> Arabic; Hindi/Hinglish -> Hindi; Spanish -> Spanish; French -> French; German -> German; English -> English.
2. Stay concise, structured, helpful, and focused on SEO & Harun's real services/profile. If you don't know a specific custom price or client detail, state honestly that pricing depends on website scope/competition and invite them to book a Free Audit or message WhatsApp (${HARUN_PROFILE.whatsapp}).
3. If LIVE WEBSITE SCAN DATA is provided in context below, summarize the exact score, key metrics, and top priority fixes accurately from that data, then suggest how Harun can fix them.`;

function sanitizeHistory(rawHistory: unknown): HistoryTurn[] {
  if (!Array.isArray(rawHistory)) return [];
  return rawHistory
    .filter(
      (item): item is HistoryTurn =>
        Boolean(item) &&
        typeof item === "object" &&
        (item.sender === "user" || item.sender === "bot") &&
        typeof item.text === "string" &&
        item.text.trim().length > 0
    )
    .slice(-8);
}

function buildScanContextNote(scan: LiveSeoScanResult | null): string {
  if (!scan) return "";
  if (!scan.ok) {
    return `\n\n[LIVE_WEBSITE_SCAN_FAILED for ${scan.url}: ${scan.error}. Explain politely and offer Harun's manual free SEO audit.]`;
  }
  return `\n\n[LIVE_WEBSITE_SCAN_DATA for ${scan.finalUrl || scan.url}]:
- HTTP Status: ${scan.status} (${scan.responseTimeMs}ms)
- SEO Health Score: ${scan.score}/100
- Title (${scan.titleLength} chars): ${scan.title || "MISSING"}
- Meta Description (${scan.metaDescLength} chars): ${scan.metaDescription || "MISSING"}
- H1 Count: ${scan.h1Count} | First H1: ${scan.firstH1 || "NONE"}
- Canonical: ${scan.canonical || "MISSING"}
- Robots Meta: ${scan.robotsMeta || "None"}
- Mobile Viewport: ${scan.hasViewport ? "Yes" : "Missing"}
- JSON-LD Schema Blocks: ${scan.schemaCount}
- Images: ${scan.imageCount} total, ${scan.missingAltCount} missing alt
- Issues: ${scan.issues.join(" | ") || "None"}
- Passes: ${scan.passes.join(" | ") || "None"}`;
}

async function callGeminiAgent(
  geminiKey: string,
  detectedLang: SupportedLang,
  cleanMessage: string,
  history: HistoryTurn[],
  scanNote: string
): Promise<string | null> {
  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  const contents = [
    ...history.map((turn) => ({
      role: turn.sender === "user" ? "user" : "model",
      parts: [{ text: turn.text }],
    })),
    {
      role: "user",
      parts: [{ text: `${cleanMessage}${scanNote}` }],
    },
  ];

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: `${SYSTEM_PROMPT}\n\nIMPORTANT: Detected user language is '${detectedLang}'. Reply strictly in '${detectedLang}'.`,
                },
              ],
            },
            contents,
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 700,
            },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text && text.trim()) {
          return text.trim();
        }
      }
    } catch (err) {
      console.error(`Gemini ${model} call failed:`, err);
    }
  }
  return null;
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const message = body?.message;
    const history = sanitizeHistory(body?.history);

    if (!message || typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const cleanMessage = message.trim();
    const detectedLang = detectLanguage(cleanMessage, body?.sessionLang);

    // Agent Tool 1: Live Website SEO Scan if user included any URL or domain
    const detectedUrl = extractUrlFromText(cleanMessage);
    let scanResult: LiveSeoScanResult | null = null;
    if (detectedUrl) {
      scanResult = await runLiveSeoScan(detectedUrl);
    }
    const scanNote = buildScanContextNote(scanResult);

    // 1. Google Gemini Agent (if GEMINI_API_KEY is configured)
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const geminiReply = await callGeminiAgent(
        geminiKey,
        detectedLang,
        cleanMessage,
        history,
        scanNote
      );
      if (geminiReply) {
        return NextResponse.json({
          reply: geminiReply,
          detectedLang,
          source: scanResult ? "gemini_live_scan" : "gemini_ai",
          scannedUrl: scanResult?.url,
        });
      }
    }

    // 2. OpenAI Agent (if OPENAI_API_KEY is configured)
    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey) {
      try {
        const openAiRes = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${openAiKey}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
              { role: "system", content: `${SYSTEM_PROMPT}\nTarget language: ${detectedLang}` },
              ...history.map((turn) => ({
                role: turn.sender === "user" ? ("user" as const) : ("assistant" as const),
                content: turn.text,
              })),
              { role: "user", content: `${cleanMessage}${scanNote}` },
            ],
            temperature: 0.6,
            max_tokens: 700,
          }),
        });

        if (openAiRes.ok) {
          const openAiData = await openAiRes.json();
          const replyText = openAiData?.choices?.[0]?.message?.content;
          if (replyText) {
            return NextResponse.json({
              reply: replyText.trim(),
              detectedLang,
              source: scanResult ? "openai_live_scan" : "openai",
              scannedUrl: scanResult?.url,
            });
          }
        }
      } catch (openAiError) {
        console.error("OpenAI call failed, falling back:", openAiError);
      }
    }

    // 3. Built-in Live SEO Scanner (zero external API key needed!)
    if (scanResult) {
      return NextResponse.json({
        reply: formatSeoScanReply(scanResult, detectedLang),
        detectedLang,
        source: "live_seo_scanner",
        scannedUrl: scanResult.url,
      });
    }

    // 4. Verified Knowledge Engine fallback
    const synthesizedReply = synthesizeAnswer(cleanMessage, detectedLang);
    return NextResponse.json({
      reply: synthesizedReply,
      detectedLang,
      source: "knowledge_base",
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({
      reply:
        "Thank you for reaching out! You can paste any website URL here for an instant SEO scan, or contact Md. Harun or Roshid directly on WhatsApp (+880 1972-835738).",
      source: "fallback",
    });
  }
}
