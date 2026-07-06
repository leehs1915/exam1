# 저스트런 (JustRun)

러닝 커뮤니티 웹앱 — React + Vite + TypeScript.

## 시작하기

```bash
npm install
npm run dev
```

기본 주소: http://localhost:5173

## 스크립트

- `npm run dev` — 개발 서버
- `npm run build` — 타입 체크(`tsc -b`) 후 프로덕션 빌드
- `npm run preview` — 빌드 결과 미리보기

## 구조

```
src/
  main.tsx      진입점
  App.tsx       전체 화면 + 상태 관리 (feed / detail / write / profile)
  types.ts      Post, Comment, View, Sort 타입
  data.ts       초기 게시글 데이터 + 헬퍼(colorFor, initialFor, scoreOf)
  index.css     전역 스타일
index.html      Pretendard 폰트 로드
```

## 기능

- 카테고리 게시판 필터 · 최신순/인기순 정렬 · 🔥 인기 배지
- 글 상세: 거리/페이스/시간 통계, 좋아요 토글, 댓글 작성
- 글쓰기: 게시판 선택 + 제목/내용
- 프로필: 누적 km·받은 좋아요 통계, 작성글 목록
- 헤더 검색 (Enter)

## 참고

- 데이터는 메모리(`useState`)에만 존재하며 새로고침 시 초기화됩니다. 실제 서비스로 확장하려면 `App.tsx`의 상태 갱신부(`submitPost`, `addComment`, `toggleLike`)를 API 호출로 교체하고, `data.ts`의 `INITIAL_POSTS`를 서버 응답으로 대체하세요.
- 폰트는 CDN(Pretendard)에서 로드합니다. 오프라인/사내망이면 패키지로 설치해 교체하세요.
