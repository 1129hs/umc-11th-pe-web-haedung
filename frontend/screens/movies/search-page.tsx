"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { searchMovies } from "../../apis/movies/search-movies";
import { BookmarkButton } from "../../components/bookmark-button";
import { cn } from "../../utils/cn";

const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342";

export function SearchPage() {
  // /search?query=스파이더맨 의 query 값을 읽는다
  const query = useSearchParams().get("query") ?? undefined;
  const router = useRouter();
  const [searchText, setSearchText] = useState(query ?? "");
  const [prevQuery, setPrevQuery] = useState(query);

  const normalizedQuery = query?.trim() ?? "";

  const searchQuery = useQuery({
    queryKey: ["movies", "search", { query: normalizedQuery }],
    queryFn: () => searchMovies({ query: normalizedQuery }),
    enabled: normalizedQuery.length > 0,
  });

  const searchResults = searchQuery.data?.results ?? [];

  if (query !== prevQuery) {
    setPrevQuery(query);
    setSearchText(query ?? "");
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextQuery = searchText.trim();
    router.push(nextQuery ? `/search?query=${encodeURIComponent(nextQuery)}` : "/search");
  }

  const hasQuery = normalizedQuery.length > 0;

  return (
    <main
      className={cn(
        "flex-1 bg-[#f5f6f8] px-4 pt-50 pb-10",
        hasQuery && "px-4 pt-8 pb-10 md:px-20 md:pb-15",
      )}
    >
      <h1
        className={cn(
          "mb-10 text-center text-[44px] font-extrabold tracking-[-0.02em] text-[#111]",
          hasQuery && "mb-5 text-left text-4xl",
        )}
      >
        {hasQuery ? "영화 검색" : "어떤 영화를 찾고 있나요?"}
      </h1>
      <form
        className={cn(
          "mx-auto flex max-w-196 items-center gap-3 rounded-xl border-2 border-[#111] bg-white py-3.5 pr-4 pl-6 shadow-[0_12px_24px_rgba(0,0,0,0.08)]",
          hasQuery &&
            "max-w-none border border-[#e5e7eb] py-2 pr-3 pl-5 shadow-[0_2px_6px_rgba(0,0,0,0.04)]",
        )}
        onSubmit={handleSubmit}
      >
        <Image src="/icons/search.svg" alt="" width={24} height={24} className="size-5 opacity-60" />
        <input
          className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[#aaa]"
          aria-label="검색어"
          placeholder="예: 스파이더맨"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        {searchText && (
          <button
            type="button"
            className="flex size-8 cursor-pointer items-center justify-center"
            aria-label="검색어 지우기"
            onClick={() => setSearchText("")}
          >
            <Image src="/icons/close.svg" alt="" width={24} height={24} className="size-5" />
          </button>
        )}
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-[#111] px-4.5 py-2.5 text-sm font-semibold text-white hover:bg-[#333]"
        >
          {hasQuery ? "다시 검색" : "검색"}
        </button>
      </form>

      {hasQuery && (
        <section>
          <div className="mt-6 flex items-center justify-between border-b border-[#e5e7eb] pb-4">
            <h2 className="text-lg font-bold">‘{query}’ 검색 결과</h2>
            <p className="text-xs text-[#999]">영화 {searchResults.length}편</p>
          </div>
          {searchQuery.isLoading ? (
            <p className="py-10 text-center text-[#888]">검색 중이에요...</p>
          ) : searchQuery.isError ? (
            <p className="py-10 text-center text-[#e5484d]">검색 결과를 불러오지 못했어요.</p>
          ) : searchQuery.isSuccess && searchResults.length === 0 ? (
            <p className="py-10 text-center text-[#888]">검색 결과가 없어요.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
              {searchResults.map((movie) => (
                <li key={movie.id} className="flex gap-4.5 border-b border-[#e5e7eb] py-5">
                  <div className="relative w-31.25 shrink-0">
                    {movie.poster_path ? (
                      <Image
                        className="block aspect-2/3 w-full rounded-lg object-cover"
                        src={`${TMDB_IMAGE_BASE_URL}${movie.poster_path}`}
                        alt={`${movie.title} 포스터`}
                        width={342}
                        height={513}
                        sizes="125px"
                      />
                    ) : (
                      <div className="aspect-2/3 w-full rounded-lg bg-[#e5e7eb]" />
                    )}
                    <BookmarkButton movieId={movie.id} />
                  </div>
                  <div className="flex flex-col gap-2.5 pt-1">
                    <h3 className="text-lg font-bold text-[#111]">{movie.title}</h3>
                    <p className="flex gap-2 text-xs text-[#999]">
                      <span>{movie.original_title}</span>
                      <span>{movie.release_date}</span>
                    </p>
                    <p className="text-[13px] leading-[1.6] text-[#555]">{movie.overview}</p>
                    <Link
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#3b5aff] no-underline"
                      href={`/movies/${movie.id}`}
                    >
                      상세 보기
                      <Image src="/icons/arrow-right.svg" alt="" width={24} height={24} className="size-3.5" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}