import { ProtectedGuard } from "@/components/protected-guard";

// (protected) 폴더는 URL에 들어가지 않는 그룹이다. 안의 페이지는 로그인해야 볼 수 있다
export default function ProtectedLayout({ children }: LayoutProps<"/">) {
  return <ProtectedGuard>{children}</ProtectedGuard>;
}
