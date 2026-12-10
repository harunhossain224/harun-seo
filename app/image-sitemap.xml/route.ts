import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = "https://www.harunseo.com";

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${baseUrl}/harun-seo.png</image:loc>
      <image:title>Harun SEO - Senior SEO Expert in Bangladesh</image:title>
      <image:caption>Official Portfolio Photo of Md. Harun or Roshid (Harun SEO), Senior Technical SEO Specialist at ScaleUP Ads Agency</image:caption>
      <image:geo_location>Dhaka, Bangladesh</image:geo_location>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/md-harun-or-roshid.png</image:loc>
      <image:title>Md. Harun or Roshid - Technical &amp; On-Page SEO Specialist</image:title>
      <image:caption>Md. Harun or Roshid Official SEO Expert Profile in Dhaka, Bangladesh</image:caption>
      <image:geo_location>Dhaka, Bangladesh</image:geo_location>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/harun.png</image:loc>
      <image:title>Md. Harun or Roshid (Harun SEO) Portrait</image:title>
      <image:caption>Md. Harun or Roshid — SEO &amp; Generative Engine Optimization Specialist</image:caption>
      <image:geo_location>Dhaka, Bangladesh</image:geo_location>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/harun-seo.png</image:loc>
      <image:title>About Harun SEO - Md. Harun or Roshid</image:title>
      <image:caption>Md. Harun or Roshid Senior SEO Specialist Biography Photo</image:caption>
      <image:geo_location>Dhaka, Bangladesh</image:geo_location>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/md-harun-or-roshid.png</image:loc>
      <image:title>Md. Harun or Roshid - About Senior SEO Specialist Bangladesh</image:title>
      <image:caption>Official Biography Portrait of Md. Harun or Roshid (Harun SEO)</image:caption>
      <image:geo_location>Dhaka, Bangladesh</image:geo_location>
    </image:image>
  </url>
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
