import { BrowserOnly } from "@/components/browser-only";
import MovieListPage from "@/screens/movies/movie-list-page";

// 정렬 기준이 localStorage에 저장되어 있어서 목록은 하이드레이션 뒤에 그린다
export default function Page() {
  return (
    <BrowserOnly
      fallback={
        <main className="mx-auto max-w-300 p-10">
          <h1 className="mb-6 text-[32px] font-extrabold">영화 목록</h1>
          <p className="py-10 text-center text-[#888]">영화 목록을 불러오는 중이에요...</p>
        </main>
      }
    >
      <MovieListPage />
    </BrowserOnly>
  );
}
