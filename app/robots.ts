import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },
    ],
    // ЗАМЕНИТЕ lionmotors.uz НА ВАШ РЕАЛЬНЫЙ ДОМЕН
    sitemap: "https://lionmotors.uz/sitemap.xml",
  };
}
