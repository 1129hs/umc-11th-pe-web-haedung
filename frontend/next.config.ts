import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // next/image로 최적화할 외부 이미지 도메인 (TMDB 포스터)
  images: {
    remotePatterns: [{ protocol: "https", hostname: "image.tmdb.org" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
