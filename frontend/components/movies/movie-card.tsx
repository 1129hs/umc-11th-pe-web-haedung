import Image from 'next/image'
import Link from 'next/link'
import type { TmdbMovie } from '../../apis/movies/models'
import { getTmdbPosterUrl } from '../../utils/movies/tmdb-image'
import { BookmarkButton } from '../bookmark-button'

interface MovieCardProps {
  movie: TmdbMovie
  isAboveFold?: boolean
}

export default function MovieCard({ movie, isAboveFold = false }: MovieCardProps) {
  const posterUrl = getTmdbPosterUrl(movie.poster_path)

  return (
    <li className="flex w-full min-w-0 flex-col">
      <div className="relative">
        <Link
          href={`/movies/${movie.id}`}
          aria-label={`${movie.title} 상세 보기`}
          className="block"
        >
          {posterUrl ? (
            // next/image가 화면 크기에 맞게 포스터를 줄여서 보내 준다
            <Image
              src={posterUrl}
              alt={`${movie.title} 포스터`}
              width={500}
              height={750}
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              loading={isAboveFold ? 'eager' : 'lazy'}
              className="block w-full aspect-2/3 rounded-lg object-cover"
            />
          ) : (
            <div className="flex w-full aspect-2/3 items-center justify-center rounded-lg bg-[#f1f1f1] text-[13px] text-[#999]">
              포스터 없음
            </div>
          )}
        </Link>
        <BookmarkButton movieId={movie.id} />
      </div>

      <div className="mt-3">
        <p className="m-0 text-base font-bold text-[#1a1a1a]">
          <Link href={`/movies/${movie.id}`} className="text-inherit no-underline">
            {movie.title}
          </Link>
        </p>
        <p className="mt-1 mb-0 text-[13px] text-[#8a8a8a]">{movie.release_date}</p>
      </div>
    </li>
  )
}
