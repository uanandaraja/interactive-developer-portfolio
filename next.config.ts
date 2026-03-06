import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: [".e2b.app"],
  images: {
    remotePatterns: [
      { hostname: "picsum.photos" },
    ],
  },
};

export default nextConfig;
