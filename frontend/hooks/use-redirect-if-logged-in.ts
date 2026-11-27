import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "../stores/auth-store";

// 이미 로그인했다면 로그인·회원가입 화면 대신 홈으로 보낸다.
// TanStack Router의 beforeLoad처럼 렌더링 전에 막을 수는 없어서, 화면이 뜬 뒤 이동한다.
export function useRedirectIfLoggedIn() {
  const router = useRouter();
  const accessToken = useAuthStore((state) => state.accessToken);

  useEffect(() => {
    if (accessToken) router.replace("/");
  }, [accessToken, router]);
}
