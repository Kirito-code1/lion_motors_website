import type { MetadataRoute } from "next";
import { getVehicles } from "@/lib/vehicles";

export default function sitemap(): MetadataRoute.Sitemap {
  // ЗАМЕНИТЕ lionmotors.uz НА ВАШ РЕАЛЬНЫЙ ДОМЕН
  const baseUrl = "https://lionmotors.uz";
  const vehicles = getVehicles();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/vehicles`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];

  // Vehicle detail pages
  const vehiclePages: MetadataRoute.Sitemap = vehicles.map((v) => ({
    url: `${baseUrl}/vehicles/${v.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticPages, ...vehiclePages];
}
