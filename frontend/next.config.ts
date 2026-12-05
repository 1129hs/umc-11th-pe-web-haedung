import type { NextConfig } from "next";

// 백엔드 서버 주소. Vercel에서는 환경변수로 EC2 주소를 넣고, 로컬에서는 기본값으로 로컬 Spring 서버를 쓴다
const backendOrigin = process.env.BACKEND_ORIGIN ?? "http://localhost:8080";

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
  // 브라우저는 같은 https 도메인의 /backend/...로 요청하고, Next 서버가 백엔드로 대신 전달한다
  // HTTPS 페이지에서 HTTP API를 직접 부를 때 생기는 혼합 콘텐츠 차단을 피하기 위함
  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: `${backendOrigin}/:path*`,
      },
    ];
  },
};

export default nextConfig;
