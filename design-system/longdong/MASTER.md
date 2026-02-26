# Design System Master File — LongDong

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** LongDong (롱동) - 유기동물 입양 연결 앱
**Generated:** 2026-02-26
**Category:** Animal Adoption / Pet Shelter Platform

---

## Global Rules

### Color Palette

| Role | Hex | Tailwind Token | Usage |
|------|-----|----------------|-------|
| Primary | `#FF6B35` | `primary` | 메인 CTA, 활성 탭, 선택 상태 |
| Primary Light | `#FFF0E8` | `primary-light` | 선택된 칩 배경, 라이트 하이라이트 |
| Secondary | `#2D3436` | `secondary` | 헤더 텍스트, 다크 요소 |
| Background | `#FFFFFF` | `bg-white` | 기본 배경 |
| Surface | `#F8F9FA` | `surface` | 카드 배경, 섹션 구분 |
| Border | `#E9ECEF` | `border` | 테두리, 구분선 |
| Text Primary | `#1A1A1A` | `text-primary` | 본문 텍스트 |
| Text Secondary | `#6C757D` | `text-secondary` | 보조 텍스트, 캡션 |
| Success | `#28A745` | `success` | 완료, 체크, 긍정 상태 |
| Heart | `#FF4757` | `heart` | 찜 하트, 좋아요 |
| Kakao | `#FEE500` | `kakao` | 카카오 로그인 버튼 |
| CTA Blue | `#2563EB` | `cta-blue` | 보호소 연락 CTA |

### Typography

- **Primary Font:** Pretendard (Korean) — next/font/local
- **Fallback Font:** Inter (English) — next/font/google
- **Mood:** 깔끔한, 모던한, 읽기 쉬운

| Token | Size | Weight | Line-height | Usage |
|-------|------|--------|-------------|-------|
| `heading-1` | 24px | Bold (700) | 1.3 | 페이지 제목 |
| `heading-2` | 20px | Bold (700) | 1.3 | 섹션 제목 |
| `heading-3` | 17px | SemiBold (600) | 1.4 | 카드 제목, 서브헤딩 |
| `body` | 15px | Regular (400) | 1.5 | 본문 텍스트 |
| `caption` | 13px | Regular (400) | 1.4 | 보조 정보 |
| `tag` | 12px | Medium (500) | 1.2 | 태그, 칩, 배지 |

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `xs` | 4px | 아이콘 내부 간격 |
| `sm` | 8px | 인라인 간격, 태그 내부 |
| `md` | 12px | 카드 간 갭, 컴포넌트 간격 |
| `base` | 16px | 페이지 좌우 패딩 |
| `lg` | 24px | 섹션 간 간격 |
| `xl` | 32px | 큰 섹션 마진 |
| `2xl` | 48px | 히어로 패딩 |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `sm` | 8px | 버튼, 인풋 |
| `md` | 12px | 카드, 칩 |
| `lg` | 16px | 바텀시트 상단 |
| `xl` | 20px | 모달 |
| `2xl` | 24px | 피드 카드 |
| `full` | 9999px | 원형 버튼, 아바타 |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | `0 1px 3px rgba(0,0,0,0.06)` | 카드 기본 |
| `shadow-md` | `0 4px 12px rgba(0,0,0,0.08)` | 호버 카드, 버튼 |
| `shadow-lg` | `0 8px 24px rgba(0,0,0,0.12)` | 바텀시트, 모달 |

---

## Component Specs

### Buttons

| Variant | BG | Text | Border | Height | Radius |
|---------|-----|------|--------|--------|--------|
| Primary | `#FF6B35` | white | none | 52px | 12px |
| Secondary | transparent | `#FF6B35` | 1.5px `#FF6B35` | 52px | 12px |
| CTA | `#2563EB` | white | none | 52px | 12px |
| Ghost | transparent | `#6C757D` | none | 44px | 8px |
| Kakao | `#FEE500` | `#000000` | none | 52px | 12px |
| Google | `#FFFFFF` | `#1A1A1A` | 1px `#E9ECEF` | 52px | 12px |
| Apple | `#000000` | `#FFFFFF` | none | 52px | 12px |

### Animal Card (Feed)

```
┌─────────────────────┐
│  ┌─────────────────┐ │
│  │                 │ │  ← 사진 (aspect 3:4, rounded-2xl top)
│  │     Photo       │ │
│  │            ♡    │ │  ← 찜 버튼 (우상단, 반투명 원형)
│  └─────────────────┘ │
│  이름, 나이           │  ← heading-3, 15px
│  #활발한 #사람좋아하는  │  ← tag, 12px, pill chips
└─────────────────────┘
rounded-2xl, shadow-sm, overflow-hidden
Grid gap: 12px, 2-column
```

### Bottom Tab Bar

```
┌──────┬──────┬──────┬──────┬──────┐
│ Home │Search│  ♡  │ Vol  │  MY  │
│  ○   │  ○   │  ○  │  ○   │  ○   │
└──────┴──────┴──────┴──────┴──────┘
Height: 64px + safe-area
BG: white, border-top: 1px #E9ECEF
Active: #FF6B35 (icon + text)
Inactive: #6C757D
Icon size: 24px, Label: 11px
```

### Personality Bar

```
활발함     ████████░░  4/5
친화력     ██████████  5/5
훈련도     ██████░░░░  3/5
```
- Height: 8px, rounded-full
- Fill: gradient from #FF6B35 to #FB923C
- Track: #F0F0F0

---

## Animation Specs (Motion)

| Action | Duration | Easing | Property |
|--------|----------|--------|----------|
| 페이지 전환 | 300ms | easeOut | opacity + translateY(20px → 0) |
| 카드 등장 | 400ms | easeOut | opacity + scale(0.95 → 1), stagger 50ms |
| 찜 하트 토글 | 200ms | spring | scale(1 → 1.3 → 1) |
| 탭 전환 | 200ms | easeInOut | opacity |
| 바텀시트 | 300ms | easeOut | translateY(100% → 0) |
| 칩 선택 | 150ms | easeOut | scale(0.95 → 1) + backgroundColor |
| 토스트 | 300ms in / 200ms out | easeOut | translateY(-20px → 0) + opacity |

---

## Mobile Layout Spec

- Viewport: 390px width (centered on desktop)
- Max-width container: `max-w-[390px] mx-auto`
- Min-height: `min-h-dvh` (dynamic viewport height)
- Safe area: `pb-[env(safe-area-inset-bottom)]`
- Page padding: 16px horizontal

---

## Anti-Patterns (Do NOT Use)

- Emojis as icons → Use Lucide React SVG icons
- Missing cursor:pointer on clickable elements
- Layout-shifting hover effects (scale that moves siblings)
- Animations > 500ms for UI micro-interactions
- Linear easing for UI transitions → Use easeOut
- Fixed elements without safe-area consideration
- Dark mode (this app is white-theme only)
