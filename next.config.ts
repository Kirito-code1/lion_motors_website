import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "chevrolet.uz" },
      { protocol: "https", hostname: "images.unsplash.com" },
      // Allow any HTTPS hostname for flexibility with admin-uploaded images
      { protocol: "https", hostname: "**" },
      // Allow localhost for development
      { protocol: "http", hostname: "localhost" },
    ],
  },
};

export default nextConfig;
