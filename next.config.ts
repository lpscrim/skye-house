import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Increase timeout for static generation (default is 60 seconds)
  staticPageGenerationTimeout: 180,
  
  // Optimize image loading
  images: {
    // Since images are already optimized AVIF, skip re-optimization
    unoptimized: true,
  },
};

export default nextConfig;
