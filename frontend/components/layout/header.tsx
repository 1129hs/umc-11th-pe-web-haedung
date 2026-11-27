'use client'

import { useQueryClient } from '@tanstack/react-query'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '../../auth/auth-context'
import { FAVORITES_QUERY_KEY } from '../../hooks/use-favorites-query'
import { useMeQuery } from '../../hooks/use-me-query'
import { useAuthStore } from '../../stores/auth-store'
import { cn } from '../../utils/cn'
import { BrowserOnly } from '../browser-only'

const navLinkClass = 'text-[15px] font-medium text-[#616773] no-underline'
const navLinkActiveClass = 'underline font-semibold text-[#17191e]'
const primaryButtonClass =
  'flex h-10 items-center rounded-lg bg-[#3662e3] px-5 text-sm font-bold text-white no-underline'
const headerClass =
  'flex items-center justify-between border-b border-[#edeff3] bg-white px-20 py-6'

const NAV_ITEMS = [
  { href: '/', label: '영화', exact: true },
  { href: '/search', label: '검색', exact: false },
  { href: '/mypage', label: '내 정보', exact: false },
]

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-[#17191e] no-underline">
      <Image
        src="/icons/movie.svg"
        alt=""
        width={24}
        height={24}
        className="size-8 rounded-lg border-2 border-[#17191e] p-0.5"
      />
      <span className="text-xl font-extrabold tracking-tight">UMCine</span>
    </Link>
  )
}

// 경로를 알기 전(서버 HTML)에 보여 줄 헤더. 레이아웃이 흔들리지 않게 같은 높이를 유지한다
export function HeaderFallback() {
  return (
    <header className={headerClass}>
      <Logo />
      <span className="h-10 w-24 animate-pulse rounded-lg bg-gray-200" />
    </header>
  )
}

export default function Header() {
  const pathname = usePathname()

  // TanStack Router의 activeProps 대신 현재 경로와 직접 비교한다
  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className={headerClass}>
      <div className="flex items-center gap-11">
        <Logo />
        <nav className="flex gap-8" aria-label="주요 메뉴">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(navLinkClass, isActive(item.href, item.exact) && navLinkActiveClass)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/search"
          className="flex size-10 items-center justify-center rounded-lg border border-[#e3e6ea] bg-white"
          aria-label="검색"
        >
          <Image src="/icons/search.svg" alt="" width={24} height={24} />
        </Link>
        {/* 로그인 여부는 localStorage의 토큰으로 정해지므로 브라우저에서만 그린다 */}
        <BrowserOnly fallback={<span className="h-10 w-24 animate-pulse rounded-lg bg-gray-200" />}>
          <HeaderAuthArea />
        </BrowserOnly>
      </div>
    </header>
  )
}

function HeaderAuthArea() {
  const { logout } = useAuth()
  const accessToken = useAuthStore((state) => state.accessToken)
  const setAccessToken = useAuthStore((state) => state.setAccessToken)
  const meQuery = useMeQuery()
  const queryClient = useQueryClient()

  const handleLogout = () => {
    setAccessToken(null)
    logout()
    // 다음에 로그인한 사람에게 이전 계정의 즐겨찾기가 보이지 않도록 캐시를 지운다
    queryClient.removeQueries({ queryKey: FAVORITES_QUERY_KEY })
  }

  if (!accessToken) {
    return (
      <Link href="/login" className={primaryButtonClass}>
        로그인
      </Link>
    )
  }

  if (meQuery.isLoading) {
    return <span className="h-10 w-24 animate-pulse rounded-lg bg-gray-200" />
  }

  return (
    <>
      <Link href="/mypage" className={primaryButtonClass}>
        마이페이지
      </Link>
      <button className="cursor-pointer text-sm text-[#616773]" onClick={handleLogout}>
        로그아웃
      </button>
    </>
  )
}
