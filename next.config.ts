import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // BUILD_CPUS=2 limits prerender workers on low-RAM machines (default: Next decides).
    ...(process.env.BUILD_CPUS ? { cpus: Number(process.env.BUILD_CPUS) } : {}),
    optimizePackageImports: ["framer-motion", "gsap", "lucide-react", "three", "@react-three/drei"],
  },
  // Optional separate output dir (used to test backend mode side by side with demo mode).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  cacheComponents: true,
  partialPrefetching: true,
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
