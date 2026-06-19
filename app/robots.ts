import type { MetadataRoute } from "next";

const BASE_URL = "https://icalculadorasalarioliquido.com.br";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
