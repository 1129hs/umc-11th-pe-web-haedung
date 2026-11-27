import { MyPage } from "@/screens/mypage/my-page";

// 로그인 토큰이 localStorage에 있어서 이 페이지는 서버에서 미리 그릴 수 없고,
// 브라우저에서 토큰을 확인한 뒤에 그린다. 그래서 즉시 이동(instant navigation) 검사에서 뺀다.
export const instant = false;

export default function Page() {
  return <MyPage />;
}
