# React UI Component Guide

🎨 모던하고 아름다운 React UI 컴포넌트 라이브러리와 가이드 시스템

## 📋 프로젝트 개요

이 프로젝트는 재사용 가능한 React UI 컴포넌트들을 모아놓은 라이브러리입니다.
각 컴포넌트의 사용법과 다양한 예제를 `/guide` 경로에서 확인할 수 있습니다.

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

서버가 실행되면 브라우저에서 `http://localhost:5173`으로 접속하세요.

- **홈페이지**: `/` - 프로젝트 소개
- **가이드**: `/guide` - 컴포넌트 가이드 및 문서

## 📁 프로젝트 구조

```
src/
├── assets/
│   ├── fonts/               # 폰트 파일
│   ├── images/              # 이미지 리소스
│   ├── scripts/             # 스크립트 파일
│   └── styles/              # SCSS 스타일 파일
│       ├── abstracts/       # 글로벌 변수, 함수, 믹스인 및 플레이스홀더 등을 포함합니다.
│       ├── base/            # 프로젝트의 기본적인 스타일 설정을 포함합니다. 여기에는 HTML 요소(예:h1, p, a)에 대한 기본 스타일이 포함됩니다.
│       ├── components/      # 재사용 가능한 UI 컴포넌트의 스타일을 정의합니다.
│       ├── guide/           # 가이드 시스템 스타일
│       ├── layout/          # 사이트 또는 애플리케이션의 레이아웃 관련 스타일을 정의합니다 (예: 헤더, 푸터, 사이드바).
│       ├── pages/           # 특정 페이지에 특화된 스타일을 정의합니다.
│       ├── themes/          # 다양한 테마 또는 스킨에 대한 스타일을 포함합니다.
│       ├── utilities/       # 유틸리티 클래스
│       ├── vendors/         # 서드파티 라이브러리 및 프레임워크의 오버라이드 및 커스텀 스타일을 포함합니다.
│       └── style.scss       # 메인 SCSS 진입점
├── components/              # UI 컴포넌트
│   ├── Accordion/
│   ├── Alert/
│   ├── Avatar/
│   ├── Badge/
│   ├── Button/
│   ├── Card/
│   ├── Checkbox/
│   ├── Chip/
│   ├── DatePicker/
│   ├── Dialog/
│   ├── Input/
│   ├── Modal/
│   ├── Progress/
│   ├── Radio/
│   ├── Select/
│   ├── Snackbar/
│   ├── Swiper/
│   ├── Switch/
│   ├── Table/
│   ├── Tabs/
│   ├── Tooltip/
│   └── index.ts
├── App.tsx
└── main.tsx
```

## 🎨 스타일 시스템

모든 스타일은 **SCSS**로 작성되어 `src/assets/styles/` 폴더에 구조화되어 있습니다.

### 주요 특징

- **단일 진입점**: `common.scss`에서 모든 스타일을 import
- **변수 중심**: `_variables.scss`에 정의된 디자인 토큰 사용
- **모듈화**: 컴포넌트별, 기능별로 분리된 SCSS 파일
- **BEM 방법론**: 클래스 네이밍에 BEM 패턴 적용
- **중첩 선택자**: SCSS의 중첩 기능을 활용한 깔끔한 코드

### 스타일 수정 방법

1. **변수 수정**: `src/assets/styles/_variables.scss`에서 색상, 간격 등 수정
2. **컴포넌트 스타일**: `src/assets/styles/components/` 폴더의 해당 파일 수정
3. **전역 스타일**: `_reset.scss`, `_utilities.scss` 수정

모든 변경사항은 Vite의 HMR(Hot Module Replacement)로 즉시 반영됩니다.

## 🧩 컴포넌트

### Button

다양한 스타일과 상태를 지원하는 버튼 컴포넌트

```tsx
import { Button } from './components';

<Button variant="primary" size="md">
  Click Me
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
- `size`: 'sm' | 'md' | 'lg'
- `fullWidth`: boolean
- `loading`: boolean

### Card

컨텐츠를 그룹화하는 카드 컴포넌트

```tsx
import { Card, CardHeader, CardBody, CardFooter } from './components';

<Card variant="elevated">
  <CardHeader>제목</CardHeader>
  <CardBody>내용</CardBody>
  <CardFooter>푸터</CardFooter>
</Card>
```

**Props:**
- `variant`: 'default' | 'elevated' | 'outlined' | 'glass'
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `hover`: boolean

### Input

라벨, 아이콘, 에러 상태를 지원하는 입력 필드

```tsx
import { Input } from './components';

<Input
  label="이메일"
  placeholder="example@email.com"
  error="에러 메시지"
/>
```

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `size`: 'sm' | 'md' | 'lg'
- `leftIcon`: ReactNode
- `rightIcon`: ReactNode

## 🎯 가이드 시스템

`/guide` 경로에서 모든 컴포넌트의 상세 문서와 인터랙티브한 예제를 확인할 수 있습니다.

### 특징

- **라이브 프리뷰**: 실시간으로 컴포넌트 동작 확인
- **코드 보기**: 각 예제의 소스 코드 확인 및 복사
- **Props 문서**: 모든 props와 사용법 상세 설명
- **반응형 디자인**: 모바일에서도 편리하게 사용

## 🎨 디자인 시스템

### 컬러 팔레트

- **Primary**: Sky Blue (#0ea5e9)
- **Neutral**: Gray Scale
- **Semantic**: Success, Warning, Error, Info

### 타이포그래피

- **Font Family**: Inter
- **Sizes**: xs, sm, base, lg, xl, 2xl, 3xl, 4xl

### 간격 (Spacing)

- xs: 0.25rem (4px)
- sm: 0.5rem (8px)
- md: 1rem (16px)
- lg: 1.5rem (24px)
- xl: 2rem (32px)
- 2xl: 3rem (48px)

## 🛠 기술 스택

- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Vite** - 빌드 도구
- **SCSS** - CSS 전처리기
- **React Router** - 라우팅

## 📝 라이선스

MIT

## 👥 기여

프로젝트에 기여하고 싶으시다면 Pull Request를 보내주세요!
