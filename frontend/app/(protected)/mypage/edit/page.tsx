import { MyPageEdit } from "@/screens/mypage/my-page-edit";

// 마이페이지와 같은 이유로 즉시 이동 검사에서 뺀다
export const instant = false;

export default function Page() {
  return <MyPageEdit />;
}
