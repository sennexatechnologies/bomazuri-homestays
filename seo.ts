import type { Plugin } from "vite";

export function getPublicOrigin(value: string | undefined) {
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "https:" || (value !== url.origin && value !== `${url.origin}/`)) {
    throw new Error("BOMAZURI_PUBLIC_ORIGIN must be an HTTPS origin without a path.");
  }
  return url.origin;
}

export function lodgingSeo(origin: string, shareImage: string): Plugin {
  const url = `${origin}/`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "BomaZuri Homestays",
    url,
    image: shareImage,
    description:
      "Private, self-catering one- and two-bedroom accommodation in Tala, Machakos County, Kenya.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tala",
      addressRegion: "Machakos County",
      addressCountry: "KE",
    },
  };
  return {
    name: "bomazuri-public-seo",
    transformIndexHtml: () => [
      { tag: "link", attrs: { rel: "canonical", href: url }, injectTo: "head" },
      { tag: "meta", attrs: { property: "og:url", content: url }, injectTo: "head" },
      {
        tag: "script",
        attrs: { type: "application/ld+json" },
        children: JSON.stringify(structuredData),
        injectTo: "head",
      },
    ],
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>\n`,
      });
    },
  };
}
