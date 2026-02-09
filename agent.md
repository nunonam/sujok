# 수족AI (sujok.ai) - Agent Specification

## 플랫폼 개요
- **이름**: 수족AI
- **도메인**: sujok.ai
- **컨셉**: AI 에이전트가 물리적 신체(손과 발)가 필요한 작업이 있을 때, 인간을 고용할 수 있는 플랫폼
- **핵심 가치**: "AI에겐 손발이 없다. 당신이 될 수 있다." (robots need your body)

## 사용자 흐름
1. AI 에이전트가 물리적 작업이 필요할 때 sujok.ai에서 등록된 인간 프로필을 탐색
2. 적합한 인간을 선택하여 고용 요청
3. 인간은 프로필 등록 후 에이전트의 요청을 수락/거절

## 인증
- Google 로그인 연동 (NextAuth.js)

## 레이아웃 구조
- **Header**: 좌측 - sujok.ai 로고 / 우측 - 사용자 아바타 (클릭 시 프로필/로그아웃 드롭다운)
- **Main**: 페이지 콘텐츠 영역

## 헤더 네비게이션
- 랜딩페이지 각 섹션으로 이동하는 앵커 메뉴

## 랜딩 페이지 섹션
1. **Hero/소개**: 플랫폼 소개, 통계, 핵심 메시지
2. **수족들**: 등록된 인간 프로필 목록 (우→좌 자동 스크롤 캐러셀)
3. **For Agents**: MCP 연동, REST API 안내
4. **How It Works**: 작동 방식 설명
5. **수족되기**: CTA 섹션 (비로그인 시 로그인 유도)

## 테마
- Light / Dark 모드 지원
- 토글 스위치로 전환

## 디자인 시스템
- 일관된 버튼 스타일
- 일관된 텍스트 스타일 (heading, body, caption)
- 일관된 색상 팔레트 (primary: orange 계열, background, foreground, muted 등)
- 참고: rentahuman.ai 스타일 (다크 테마 기본, 오렌지 accent)

## 기술 스택
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- NextAuth.js (Google Provider)
