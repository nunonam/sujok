# 수족AI - Planning & Todo

## Phase 1: 기반 설정
- [x] 1.1 디자인 토큰 및 테마 시스템 구축 (globals.css 색상 변수, light/dark)
- [x] 1.2 공통 컴포넌트 생성 (Button, Typography 등)
- [x] 1.3 ThemeProvider 및 테마 토글 구현

## Phase 2: 레이아웃
- [x] 2.1 Header 컴포넌트 (로고, 앵커 네비게이션, 아바타/로그인 버튼)
- [x] 2.2 Layout 적용 (Header + Main 구조)

## Phase 3: 랜딩 페이지 섹션
- [x] 3.1 Hero 섹션 (소개, 통계, CTA 버튼)
- [x] 3.2 수족들 섹션 (프로필 카드 캐러셀, 우→좌 자동 스크롤)
- [x] 3.3 For Agents 섹션 (API/MCP 안내)
- [x] 3.4 How It Works 섹션
- [x] 3.5 수족되기 CTA 섹션

## Phase 4: 인증
- [x] 4.1 NextAuth.js v5 설치 및 Google Provider 설정
- [x] 4.2 로그인/로그아웃 UI 연동 (AuthButton 컴포넌트)
- [x] 4.3 아바타 드롭다운 (프로필/로그아웃)

## 빌드 상태
- ✅ `next build` 성공

## 진행 상황
- 현재 단계: 전체 완료
- Google OAuth 연동하려면 `.env.local`에 실제 Google Client ID/Secret 입력 필요
