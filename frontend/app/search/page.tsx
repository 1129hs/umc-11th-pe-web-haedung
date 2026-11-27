import { Suspense } from "react";
import { SearchPage } from "@/screens/movies/search-page";

// SearchPage는 useSearchParams로 검색어를 읽으므로 Suspense로 감싼다
export default function Page() {
  return (
    <Suspense fallback={<main className="flex-1 bg-[#f5f6f8]" />}>
      <SearchPage />
    </Suspense>
  );
}
