import { Suspense } from "react";
import { MovieDetailPage, StatusMessage } from "@/screens/movies/movie-detail-page";

// [movieId]는 동적 경로라서 /movies/550 이면 movieId로 "550"을 받는다
export default function Page({ params }: PageProps<"/movies/[movieId]">) {
  return (
    <Suspense fallback={<StatusMessage message="영화 정보를 불러오는 중이에요..." />}>
      <MovieDetailContent params={params} />
    </Suspense>
  );
}

async function MovieDetailContent({ params }: Pick<PageProps<"/movies/[movieId]">, "params">) {
  const { movieId } = await params;
  return <MovieDetailPage movieIdParam={movieId} />;
}
