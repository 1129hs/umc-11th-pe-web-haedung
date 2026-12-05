import type { TmdbMovie } from '../../apis/movies/models'
import MovieCard from './movie-card'

// 넓은 화면에서 한 줄에 보이는 카드 수. 첫 줄 포스터는 화면에 바로 보이므로 미루지 않고 불러온다
const FIRST_ROW_SIZE = 5

interface MovieGridProps {
  movies: TmdbMovie[]
}

export default function MovieGrid({ movies }: MovieGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-6">
      {movies.map((movie, index) => (
        <MovieCard key={movie.id} movie={movie} isAboveFold={index < FIRST_ROW_SIZE} />
      ))}
    </ul>
  )
}
