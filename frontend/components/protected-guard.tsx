"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuthStore } from "../stores/auth-store";
import { BrowserOnly } from "./browser-only";

interface ProtectedGuardProps {
  children: ReactNode;
}

// week8의 routes/(protected)/route.tsx의 beforeLoad를 대신한다.
// 토큰이 localStorage에 있어서 서버는 알 수 없으므로 하이드레이션 뒤 브라우저에서 확인한다.
export function ProtectedGuard({ children }: ProtectedGuardProps) {
  return (
    <BrowserOnly>
      <TokenCheck>{children}</TokenCheck>
    </BrowserOnly>
  );
}

function TokenCheck({ children }: ProtectedGuardProps) {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);

  useEffect(() => {
    if (!accessToken) router.replace("/login");
  }, [accessToken, router]);

  if (!accessToken) return null;
  return children;
}
