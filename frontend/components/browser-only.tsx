"use client";

import { useSyncExternalStore, type ReactNode } from "react";

interface BrowserOnlyProps {
  children: ReactNode;
  // 서버 HTML과 브라우저 첫 화면에 보여 줄 내용
  fallback?: ReactNode;
}

const subscribe = () => () => {};

// 로그인 토큰처럼 localStorage에 저장된 값으로 화면이 달라지는 부분은
// 서버 HTML과 브라우저 첫 화면이 어긋나므로, 하이드레이션이 끝난 뒤에 그린다.
// 서버와 하이드레이션 때는 getServerSnapshot(false)을 쓰고, 그다음 렌더링부터 true가 된다.
export function BrowserOnly({ children, fallback = null }: BrowserOnlyProps) {
  const isBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return isBrowser ? children : fallback;
}
