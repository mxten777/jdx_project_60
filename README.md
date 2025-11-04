
# ZLang Decoder 프로젝트 문서

## 개요

ZLang Decoder는 신조어(줄임말, 유행어 등)를 쉽고 친절하게 해석해주는 프리미엄 웹앱입니다. 시니어도 쉽게 사용할 수 있도록 대형 폰트, 고대비, 반응형, 다국어, 다크모드, 접근성, 프리미엄 UI/UX를 모두 갖췄습니다.

---

## 주요 기능

- **신조어 해석**: 입력한 신조어를 AI가 해석 및 설명
- **프리미엄 UI/UX**: 그라데이션, 글래스모피즘, 카드, 배지, 고급 폰트, 반응형, 다크모드
- **모바일/PC 완벽 대응**: 햄버거 메뉴, 여백/경계 최적화, 모든 해상도 지원
- **다국어 지원**: 한글/영문 토글
- **대시보드**: 신조어 통계, 차트, 인기/추천 신조어
- **퀴즈/챗봇**: 신조어 퀴즈, 챗봇 질의응답
- **피드백/모달/토스트/툴팁**: 다양한 안내 및 상호작용
- **접근성**: 키보드 내비, ARIA, 큰 글씨, 명확한 색상

---

## 폴더 구조

```
src/
  components/   # 버튼, 카드, 입력, 가이드, 토스트, 모달, 툴팁 등 UI 컴포넌트
  pages/        # Home, Detail, Favorites, Admin, Quiz, Chatbot, Dashboard 등 주요 페이지
  i18n.ts       # 다국어/언어 컨텍스트 및 번역
  App.tsx       # 라우팅, 글로벌 레이아웃, 네비게이션, 다크모드, 언어 토글
  index.css     # Tailwind, 프리미엄 커스텀 CSS, 폰트, 다크모드, 반응형
  main.tsx      # 앱 진입점
```

---

## 기술 스택

- **Frontend**: React 18, TypeScript, Vite
- **스타일**: TailwindCSS (커스텀 테마), index.css (프리미엄 스타일)
- **애니메이션**: Framer Motion
- **아이콘**: Lucide React
- **폼**: React Hook Form
- **라우팅**: React Router v6
- **폰트**: Pretendard, Montserrat, SUIT (프리미엄 조합)

---

## 주요 UI/UX 설계

- **프리미엄 컬러/그라데이션/글래스/카드**: Tailwind 커스텀 + index.css
- **헤드라인/버튼 폰트**: Montserrat+SUIT+Pretendard 조합
- **모바일 햄버거 메뉴**: App.tsx에서 반응형 네비게이션 구현
- **다크모드**: 글로벌 토글, 모든 컴포넌트/카드/배지/텍스트에 최적화
- **경계/여백**: 카드 margin/padding, border-radius, box-shadow, border로 분리감 강화
- **버튼/입력**: 반응형 크기, 한 줄/아래 배치, 접근성 고려

---

## 실행 방법

1. 의존성 설치
   ```bash
   npm install
   ```
2. 개발 서버 실행
   ```bash
   npm run dev
   ```
3. 브라우저에서 `http://localhost:5173` 접속

---

## 커스텀/확장 포인트

- **신조어 데이터/AI**: 실제 API 연동 필요시 `onSubmit` 함수와 `ZwordResult` 타입 확장
- **다국어**: `src/i18n.ts`에서 번역 키 추가/확장
- **UI 테마**: `tailwind.config.js`, `index.css`에서 색상/폰트/그라데이션/카드 스타일 조정
- **피드백/모달/토스트**: `components/` 내 Toast, Modal, Tooltip 등 활용
- **접근성**: ARIA, 키보드 내비, 명확한 대비 등 추가 가능

---

## 기여/문의

- 코드/기능/스타일 개선 PR 환영
- 문의: [your-email@example.com]

---

## 라이선스

MIT License
