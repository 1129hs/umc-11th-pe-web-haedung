import type { Metadata } from "next";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next";
import Header, { HeaderFallback } from "@/components/layout/header";
import { TmdbAttribution } from "@/components/layout/tmdb-attribution";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "UMCine",
  description: "TMDB 영화 정보를 보고 평점과 즐겨찾기를 남기는 UMCine",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col">
        <Providers>
          {/* 헤더와 푸터는 현재 경로(usePathname)를 읽으므로 Suspense로 감싼다 */}
          <Suspense fallback={<HeaderFallback />}>
            <Header />
          </Suspense>
          <div className="flex flex-1 flex-col">{children}</div>
          <Suspense fallback={null}>
            <TmdbAttribution />
          </Suspense>
        </Providers>
        {/* Analytics도 현재 경로를 읽으므로 Suspense로 감싼다 */}
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
