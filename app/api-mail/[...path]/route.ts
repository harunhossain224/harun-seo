import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

interface RouteContext {
  params: Promise<{ path: string[] }>;
}

/**
 * Resolves the upstream target URL for /api-mail/* routes:
 * - /api-mail/v3/*   -> https://api.internal.temp-mail.io/api/v3/*
 * - /api-mail/plus/* -> https://tempmail.plus/api/*
 * - /api-mail/*      -> https://api.mail.tm/*
 */
function resolveUpstreamUrl(segments: string[], search: string): string {
  if (segments[0] === "v3") {
    return `https://api.internal.temp-mail.io/api/v3/${segments.slice(1).join("/")}${search}`;
  }
  if (segments[0] === "plus") {
    return `https://tempmail.plus/api/${segments.slice(1).join("/")}${search}`;
  }
  return `https://api.mail.tm/${segments.join("/")}${search}`;
}

async function proxyMailRequest(request: NextRequest, context: RouteContext): Promise<Response> {
  const { path } = await context.params;
  const search = request.nextUrl.search || "";
  const targetUrl = resolveUpstreamUrl(path, search);

  const headers: Record<string, string> = {
    Accept: "application/json",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  };

  const auth = request.headers.get("authorization");
  if (auth) headers["Authorization"] = auth;

  const contentType = request.headers.get("content-type");
  if (contentType) headers["Content-Type"] = contentType;

  const method = request.method.toUpperCase();
  const body = method !== "GET" && method !== "HEAD" ? await request.text() : undefined;

  try {
    const upstream = await fetch(targetUrl, {
      method,
      headers,
      body: body && body.length > 0 ? body : undefined,
      cache: "no-store",
    });

    const responseText = await upstream.text();
    const resHeaders = new Headers();
    resHeaders.set("Content-Type", upstream.headers.get("content-type") || "application/json; charset=utf-8");
    resHeaders.set("Cache-Control", "no-store");
    resHeaders.set("X-Robots-Tag", "noindex, nofollow");

    return new NextResponse(responseText, {
      status: upstream.status,
      headers: resHeaders,
    });
  } catch (error) {
    console.error("Mail proxy error:", error);
    return NextResponse.json(
      { error: "Upstream mail service unavailable" },
      { status: 502 }
    );
  }
}

export async function GET(request: NextRequest, context: RouteContext) {
  return proxyMailRequest(request, context);
}

export async function POST(request: NextRequest, context: RouteContext) {
  return proxyMailRequest(request, context);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  return proxyMailRequest(request, context);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return proxyMailRequest(request, context);
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, DELETE, PATCH, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, Accept",
    },
  });
}
