import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  staticPageGenerationTimeout: 180,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
