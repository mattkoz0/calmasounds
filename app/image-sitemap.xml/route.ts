import { screenshotPaths } from "@/app/utils/screenshots";
import { NextResponse } from "next/server";

const BASE_URL = "https://www.calmasounds.com";

const locales = ["en", "es", "fr", "de", "pl", "pt-BR", "ko", "ja"];

const galleries = [
  "", "/white-noise-app", "/brown-noise-app", "/sleep-sounds-app", "/nature-sounds-app",
  "/focus-sounds-app", "/tinnitus-sounds-app", "/relaxing-sounds", "/sound-mixer-app",
];

function buildImageSitemap(): string {
  const entries = [
    ...galleries.flatMap(page => locales.map(locale => ({
      path: (locale === "en" ? "" : "/" + locale) + page,
      images: screenshotPaths(locale),
    }))),
    ...["/rain-sounds-app", "/pink-noise-app"].map(path => ({
      path, images: screenshotPaths("en", true),
    })),
  ];
  const urls = entries.map(({ path, images }) => `  <url>
    <loc>${BASE_URL}${path}</loc>
${images.map(image => `    <image:image><image:loc>${BASE_URL}${image}</image:loc></image:image>`).join("\n")}
  </url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>`;
}

export async function GET() {
  const sitemap = buildImageSitemap();
  return new NextResponse(sitemap, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
