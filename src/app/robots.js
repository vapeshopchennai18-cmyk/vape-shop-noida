import { SITE_URL } from "@/data/siteConfig";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/*?search=", "/products?search="],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/*?search=", "/products?search="],
      },
      {
        userAgent: "Googlebot-Image",
        allow: "/",
      },
      {
        userAgent: "Bingbot",
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

