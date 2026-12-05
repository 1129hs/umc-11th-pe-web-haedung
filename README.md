# UMCine — 영화 기록 서비스

> TMDB 영화 정보를 바탕으로 영화에 평점·후기를 남기고, 보고 싶은 영화를 즐겨찾기로 관리하는 웹서비스

UMC 11기 Web 트랙 주차별 실습으로 시작해 배포까지 진행한 **개인 프로젝트**입니다. 백엔드 API·DB 설계부터 프론트엔드, AWS 배포까지 맡았습니다.

- 서비스: https://haedung-umcine.vercel.app

## 구성

```
Next.js (Vercel) ──▶ Spring Boot (AWS EC2) ──▶ MySQL (AWS RDS)
       │
       └──▶ TMDB API (영화 정보 조회)
```

| 폴더 | 설명 |
| --- | --- |
| `backend/` | Spring Boot API 서버 — 회원, 인증, 평점, 즐겨찾기 |
| `frontend/` | Next.js 웹 — 영화 검색·상세는 TMDB에서, 회원·평점·즐겨찾기는 백엔드에서 조회 |

## 기술 스택

| 분류 | 사용 기술 |
| --- | --- |
| Backend | Java 21, Spring Boot 3.5, Spring Data JPA, Bean Validation |
| DB | MySQL (운영: AWS RDS) / H2 (테스트) |
| Auth | JWT (jjwt), BCrypt (spring-security-crypto) |
| Docs | Swagger (springdoc-openapi) |
| Test | JUnit 5, MockMvc, Mockito |
| Frontend | Next.js, React, TanStack Query, Zustand, Tailwind CSS |
| Deploy | AWS EC2 · RDS (백엔드), Vercel (프론트엔드) |

## 주요 기능

- 회원가입(이메일·닉네임 중복 확인), 로그인(JWT 발급), 내 정보 조회·수정
- 영화 검색·상세 조회 (TMDB)
- 평점·후기 작성, 수정, 삭제 — 본인 평점만 수정·삭제 가능
- 즐겨찾기 등록, 목록 조회, 해제, 영화별 즐겨찾기 여부 확인
- 평점과 즐겨찾기를 한 번에 저장하는 영화 기록 API

## 설계에서 신경 쓴 점

**인증과 인가를 나눠서 처리했습니다.**
- `AuthInterceptor`는 인증만 맡습니다. 모든 경로를 기본으로 잠그고, 로그인·회원가입·중복 확인처럼 로그인 없이 써야 하는 경로만 예외로 열었습니다. Bearer 토큰의 서명과 만료를 검증한 뒤 토큰에서 꺼낸 회원 ID를 요청에 담습니다.
- "이 평점이 요청자의 것인가" 같은 인가는 서비스 계층에서 확인합니다. 평점이 없으면 404, 주인이 다르면 403을 돌려줍니다.
- 요청자 ID는 요청 바디나 경로가 아니라 **토큰에서만** 꺼내기 때문에, 다른 사람의 ID로 바꿔치기할 수 없습니다.

**함께 저장해야 하는 데이터는 하나의 트랜잭션으로 묶었습니다.**
- `POST /movie-records`는 평점과 즐겨찾기를 한 트랜잭션에서 저장합니다. 둘 중 하나가 실패하면 둘 다 롤백되어, 한쪽만 저장되는 상황이 생기지 않습니다.

**응답과 예외 형식을 통일했습니다.**
- 성공 응답은 공통 `ApiResponse`로 감싸고, 예외는 `GlobalExceptionHandler`에서 같은 형식으로 변환합니다.
- `open-in-view`를 꺼서 HTTP 요청이 끝날 때까지 DB 커넥션을 쥐고 있지 않도록 했습니다.

## API

| Method | Endpoint | 설명 | 인증 |
| --- | --- | --- | --- |
| POST | `/members` | 회원가입 | ✗ |
| GET | `/members/email/{email}` | 이메일 중복 확인 | ✗ |
| GET | `/members/nickname/{nickname}` | 닉네임 중복 확인 | ✗ |
| POST | `/auth/login` | 로그인 (JWT 발급) | ✗ |
| GET | `/members/me` | 내 정보 조회 | ✓ |
| PATCH | `/members/me` | 내 정보 수정 | ✓ |
| GET | `/members/{memberId}/ratings` | 회원의 평점 목록 | ✓ |
| POST | `/ratings` | 평점 작성 | ✓ |
| PATCH | `/ratings/{ratingId}` | 평점 수정 (본인만) | ✓ |
| DELETE | `/ratings/{ratingId}` | 평점 삭제 (본인만) | ✓ |
| POST | `/favorites` | 즐겨찾기 등록 | ✓ |
| GET | `/favorites` | 내 즐겨찾기 목록 | ✓ |
| GET | `/favorites/{movieId}` | 영화별 즐겨찾기 여부 | ✓ |
| DELETE | `/favorites/{movieId}` | 즐겨찾기 해제 | ✓ |
| POST | `/movie-records` | 평점 + 즐겨찾기 동시 저장 | ✓ |

로컬에서 실행하면 Swagger UI(`/swagger-ui/index.html`)에서 전체 API를 확인할 수 있습니다.

## 테스트

H2 인메모리 DB로 외부 인프라 없이 실행됩니다.

- **API 테스트** (`@SpringBootTest` + MockMvc): 토큰 없이 요청하면 401, 중복 등록하면 409, 바디에 회원 ID가 없어도 토큰 주인 기준으로 저장되는지 확인
- **서비스 단위 테스트** (Mockito): 남의 평점을 수정하면 403이 나고 점수·후기가 그대로이며 저장이 호출되지 않는지, 중복 평점·즐겨찾기는 저장 전에 막히는지 확인

```bash
cd backend
./gradlew test
```

## 로컬 실행

### Backend

```bash
cd backend
export DB_USER=...
export DB_PASSWORD=...
export JWT_SECRET=...
export JWT_ACCESS_EXPIRATION=3600
./gradlew bootRun --args='--spring.profiles.active=local'
```

| 환경 변수 | 설명 |
| --- | --- |
| `DB_USER`, `DB_PASSWORD` | MySQL 계정 |
| `DB_HOST` | DB 주소 (운영 프로필에서 사용) |
| `JWT_SECRET` | JWT 서명 키 |
| `JWT_ACCESS_EXPIRATION` | 액세스 토큰 유효 시간(초) |
| `FRONTEND_ORIGIN` | CORS 허용 프론트 주소 (운영 프로필에서 사용) |

### Frontend

```bash
cd frontend
pnpm install
pnpm dev
```

| 환경 변수 | 설명 |
| --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | 백엔드 서버 주소 |
| `NEXT_PUBLIC_TMDB_API_BASE_URL` | TMDB API 주소 |
| `NEXT_PUBLIC_TMDB_ACCESS_TOKEN` | TMDB 액세스 토큰 |

---

This product uses the TMDB API but is not endorsed or certified by TMDB.
