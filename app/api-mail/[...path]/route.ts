import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

const MAIL_TM_BASE = "https://api.mail.tm";

interface RouteContext {
  params: Promise<{ path: string[] }>;
}

/**
 * Proxies requests from /api-mail/* to https://api.mail.tm/* server-side
 * without forwarding browser Origin/Host headers that trigger upstream 403/CORS blocks.
 */
async function proxyToMailTm(request: NextRequest, context: RouteContext): Promise<Response> {
  const { path } = await context.params;
  const search = request.nextUrl.search || "";
  const targetUrl = `${MAIL_TM_BASE}/${path.join("/")}${search}`;

  const headers: Record<string, string> = {
    Accept: request.headers.get("accept") || "application/json",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  };

  const auth = request.headers.get("authorization");
  if (auth) headers["Authorization"] = auth;

  const contentType = request.headers.get("content-type");
  if (contentType) headers["Content-Type"] = contentType;

  const method = request.method.toUpperCase();
  const body = method !== "GET" && method !== "HEAD" ? await request.text() : undefined;

  try {
    let upstream = await fetch(targetUrl, {
      method,
      headers,
      body: body && body.length > 0 ? body : undefined,
      cache: "no-store",
    });

    if (upstream.status === 403) {
      upstream = await fetch(`https://pro-tempmail.netlify.app/api-mail/${path.join("/")}${search}`, {
        method,
        headers,
        body: body && body.length > 0 ? body : undefined,
        cache: "no-store",
      });
    }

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
    console.error("Mail.tm proxy error:", error);
    return NextResponse.json(
      { error: "Upstream Mail.tm service unavailable" },
      { status: 502 }
    );
  }
}

export async function GET(request: NextRequest, context: RouteContext) {
  return proxyToMailTm(request, context);
}

export async function POST(request: NextRequest, context: RouteContext) {
  return proxyToMailTm(request, context);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  return proxyToMailTm(request, context);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return proxyToMailTm(request, context);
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
