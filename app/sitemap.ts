import type { MetadataRoute } from "next";

const BASE_URL = "https://icalculadorasalarioliquido.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date("2026-06-16"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/calculadora-inss`,
      lastModified: new Date("2026-06-16"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/calculadora-irrf`,
      lastModified: new Date("2026-06-16"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/calculadora-fgts`,
      lastModified: new Date("2026-06-16"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
