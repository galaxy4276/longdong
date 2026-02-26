# 🐾 LongDong (롱동) - 유기동물 입양 연결 앱 목업 작업지시서

## 프로젝트 개요
보호소 유기동물 사진을 AI로 자동 보정해 인스타그램 스타일 피드로 보여주는 입양 연결 앱.
마음에 드는 동물을 찜하거나 보호소에 직접 연락 가능하며, 봉사활동 신청 및 보상 시스템 포함.

## 기술 스택
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4
- **Animation**: Motion (framer-motion)
- **Icons**: Lucide React
- **Font**: Pretendard (한글), Inter (영문)
- **Theme**: White-based Modern Minimal

---

## 화면 흐름도 (Screen Flow)

```
[1. Splash] → [2. Login] → [3. Onboarding] → [4. Home Feed]
                                                    │
                              ┌─────────┬───────────┼───────────┬──────────┐
                              │         │           │           │          │
                         [5. Search] [6. Detail] [7. Favorites] [8. Vol] [9. My]
                                        │                        │         │
                                   [6a. Contact]           [8a. Apply] [9a. Badge]
                                   [6b. Gallery]           [8b. History] [9b. Setting]
```

### Bottom Tab Navigation (4 + 1)
| Tab | 아이콘 | 화면 | 설명 |
|-----|--------|------|------|
| 홈 | Home | Home Feed | 2열 그리드 피드 |
| 탐색 | Search | Search/Filter | 지역/종/성격 필터 |
| 찜 | Heart | Favorites | 찜한 동물 목록 |
| 봉사 | HandHeart | Volunteer | 봉사 신청/내역 |
| MY | User | My Page | 프로필/배지/설정 |

---

## 작업 단계별 지시서

### Phase 0: 프로젝트 초기 설정
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 0-1 | Next.js 프로젝트 생성 | `create-next-app` (App Router, TypeScript, Tailwind) | `npm run dev` 정상 실행 |
| 0-2 | 의존성 설치 | motion, lucide-react | package.json에 등록 확인 |
| 0-3 | 폰트 설정 | Pretendard + Inter (next/font) | layout.tsx에 적용 |
| 0-4 | 글로벌 스타일 | White theme 기본 컬러 토큰 정의 | globals.css 컬러 변수 |
| 0-5 | 공통 레이아웃 | 모바일 뷰포트(390px) 중앙 정렬 래퍼 | MobileLayout 컴포넌트 |
| 0-6 | 로그인 에셋 준비 | Kakao/Google/Apple 로그인 버튼 SVG | public/assets/ 배치 |

---

### Phase 1: 인증 화면 (Splash + Login)
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 1-1 | Splash Screen | 로고 + 앱명 fade-in 애니메이션, 2초 후 자동 이동 | `/` → 2초 후 `/login` |
| 1-2 | Login Screen | 앱 소개 일러스트 + 소셜 로그인 3종 버튼 | UI 렌더링 확인 |
| 1-3 | Kakao 로그인 버튼 | 카카오 공식 가이드 컬러(#FEE500) + 아이콘 | 클릭 시 `/onboarding` 이동 |
| 1-4 | Google 로그인 버튼 | Google 공식 스타일 (흰 배경 + 테두리) | 클릭 시 `/onboarding` 이동 |
| 1-5 | Apple 로그인 버튼 | Apple 공식 스타일 (검은 배경) | 클릭 시 `/onboarding` 이동 |
| 1-6 | 로그인 상태 관리 | localStorage에 `isLoggedIn` 플래그 저장 | 새로고침 시 상태 유지 |

**UI 스펙:**
- 배경: 순백 (#FFFFFF)
- 로고 영역: 상단 40% 차지
- 버튼 영역: 하단 정렬, 버튼 간 12px 간격
- 버튼 높이: 52px, border-radius: 12px

---

### Phase 2: 온보딩 (관심사 선택)
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 2-1 | 관심사 선택 화면 | "어떤 친구에 관심 있으세요?" 타이틀 | `/onboarding` 라우트 |
| 2-2 | 관심 카테고리 칩 | 강아지/고양이/소동물/파충류/조류/모두 | 다중 선택 토글 |
| 2-3 | 선택 애니메이션 | 칩 선택 시 scale + 컬러 변경 (motion) | 부드러운 전환 |
| 2-4 | 시작하기 버튼 | 1개 이상 선택 시 활성화 → `/home` 이동 | 비활성 상태 시각적 구분 |

**UI 스펙:**
- 칩: pill 형태, 아이콘 + 텍스트, 미선택(gray-100), 선택(primary + ring)
- CTA 버튼: 하단 고정, 56px 높이, primary 컬러
- Primary Color: #FF6B35 (따뜻한 오렌지)

---

### Phase 3: 홈 피드 (핵심 화면)
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 3-1 | Bottom Tab Bar | 5개 탭 + 활성 상태 표시 | 고정 하단 네비게이션 |
| 3-2 | Home Header | 앱 로고 + 알림 벨 아이콘 | 상단 고정 |
| 3-3 | 카테고리 필터 칩 | "전체/강아지/고양이/소동물" 가로 스크롤 | 탭 전환 필터 |
| 3-4 | 2열 그리드 피드 | Masonry/Pinterest 스타일, 카드 컴포넌트 | 스크롤 가능한 피드 |
| 3-5 | 동물 카드 | 사진 + 이름 + 나이 + 성격태그(최대 2개) + 찜 버튼 | 카드 UI 완성 |
| 3-6 | 찜 버튼 인터랙션 | 하트 아이콘 토글 + scale 애니메이션 | 시각적 피드백 |
| 3-7 | 카드 클릭 | 상세 페이지(`/detail/[id]`)로 이동 | 라우팅 동작 |
| 3-8 | Mock 데이터 | 동물 12마리 JSON (이름/나이/성격/사진URL/보호소) | data/animals.ts |

**UI 스펙:**
- 카드: rounded-2xl, shadow-sm, overflow-hidden
- 사진: aspect-ratio 3:4, object-cover
- 성격 태그: 작은 pill (#F0F0F0 배경), 폰트 12px
- 찜 하트: 카드 우상단, 반투명 배경 원형
- 그리드 gap: 12px, 좌우 패딩: 16px

---

### Phase 4: 동물 상세 화면
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 4-1 | 상세 페이지 레이아웃 | 풀스크린 사진 + 슬라이드업 정보 패널 | `/detail/[id]` |
| 4-2 | 사진 갤러리 | 사진 1장 히어로 + 하단 3장 미니 썸네일 | 탭 시 확대 |
| 4-3 | 기본 정보 섹션 | 이름/품종/나이/성별/체중/중성화 여부 | 아이콘 + 텍스트 그리드 |
| 4-4 | 성격 지표 바 | 활발함/친화력/훈련도 → 5단계 프로그레스 바 | 시각적 게이지 |
| 4-5 | 건강 정보 | 예방접종/질병이력 체크리스트 | 체크 아이콘 목록 |
| 4-6 | 보호소 정보 카드 | 보호소명 + 주소 + 전화번호 + 지도 placeholder | 카드 형태 |
| 4-7 | CTA 버튼 영역 | "보호소 연락하기" + "찜하기" 2개 버튼 | 하단 고정 |
| 4-8 | 뒤로가기 | 좌상단 뒤로가기 버튼 (반투명 원형) | router.back() |

**UI 스펙:**
- 히어로 사진: 화면 상단 45% 차지
- 정보 패널: rounded-t-3xl, -mt-6 (사진 위로 겹침)
- 성격 바: 높이 8px, rounded-full, primary 그라데이션
- CTA 영역: 하단 safe-area 포함, 그림자

---

### Phase 5: 탐색 (검색/필터)
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 5-1 | 검색 바 | 상단 검색 인풋 + 돋보기 아이콘 | `/search` |
| 5-2 | 필터 시트 | 지역/종류/나이/성격 필터 바텀시트 | 필터 아이콘 클릭 시 오픈 |
| 5-3 | 필터 결과 그리드 | 홈 피드와 동일 카드 재사용 | 필터 적용 시 목록 변경 |
| 5-4 | 빈 상태 | 검색 결과 없을 때 일러스트 + 안내 텍스트 | 빈 상태 UI |

---

### Phase 6: 찜 목록
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 6-1 | 찜 목록 화면 | 찜한 동물 리스트 (1열 카드) | `/favorites` |
| 6-2 | 찜 상태 관리 | useState + localStorage 동기화 | 새로고침 유지 |
| 6-3 | 찜 해제 | 스와이프 또는 하트 토글로 제거 | 애니메이션 퇴장 |
| 6-4 | 빈 상태 | "아직 찜한 친구가 없어요" + CTA | 홈으로 이동 버튼 |

---

### Phase 7: 봉사활동
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 7-1 | 봉사 메인 화면 | 상단: 내 봉사 현황 카드, 하단: 봉사 목록 | `/volunteer` |
| 7-2 | 봉사 현황 카드 | 총 봉사 횟수 + 현재 레벨 + 프로그레스 링 | 시각적 게이지 |
| 7-3 | 봉사 일정 목록 | 보호소별 봉사 일정 리스트 (날짜/시간/장소) | 스크롤 리스트 |
| 7-4 | 봉사 신청 | 신청 버튼 → 확인 모달 → 완료 토스트 | 신청 완료 플로우 |
| 7-5 | 배지 시스템 | 봉사 5/10/20/50회 달성 배지 표시 | 배지 그리드 |
| 7-6 | 레벨 시스템 | 씨앗→새싹→나무→숲 레벨 (아이콘 + 텍스트) | 레벨 업 애니메이션 |

**레벨 체계:**
| 레벨 | 이름 | 조건 | 보상 |
|-------|------|------|------|
| 1 | 씨앗 | 가입 시 | 프로필 뱃지 |
| 2 | 새싹 | 봉사 5회 | 봉사 인증서 |
| 3 | 나무 | 봉사 15회 | 특별 프로필 프레임 |
| 4 | 숲 | 봉사 30회 | 앰배서더 칭호 |

---

### Phase 8: 마이페이지
| # | 작업 | 상세 | 완료 기준 |
|---|------|------|-----------|
| 8-1 | 프로필 헤더 | 아바타 + 닉네임 + 레벨 배지 | 상단 프로필 영역 |
| 8-2 | 활동 통계 | 찜 수 / 봉사 횟수 / 배지 수 (3열 카운터) | 통계 카드 |
| 8-3 | 메뉴 리스트 | 내 배지/봉사 이력/알림 설정/문의하기/로그아웃 | 리스트 아이템 |
| 8-4 | 로그아웃 | 확인 다이얼로그 → localStorage 초기화 → `/login` | 로그아웃 플로우 |

---

### Phase 9: 공통 컴포넌트
| # | 컴포넌트 | 용도 | Props |
|---|----------|------|-------|
| 9-1 | MobileLayout | 모바일 뷰포트 래퍼 | children |
| 9-2 | BottomTabBar | 하단 탭 네비게이션 | activeTab |
| 9-3 | AnimalCard | 동물 카드 (피드용) | animal, onFavorite |
| 9-4 | ChipFilter | 필터 칩 (카테고리용) | items, selected, onChange |
| 9-5 | PersonalityBar | 성격 지표 바 | label, value (1-5) |
| 9-6 | BadgeItem | 배지 아이템 | badge, unlocked |
| 9-7 | ActionButton | CTA 버튼 | label, variant, onClick |
| 9-8 | BottomSheet | 바텀 시트 모달 | isOpen, onClose, children |
| 9-9 | Toast | 토스트 알림 | message, type |
| 9-10 | EmptyState | 빈 상태 | icon, title, description, action |

---

## 디자인 토큰

### Colors
```
--color-primary: #FF6B35       (따뜻한 오렌지 - 메인)
--color-primary-light: #FFF0E8 (오렌지 라이트 배경)
--color-secondary: #2D3436     (다크 그레이 - 텍스트)
--color-bg: #FFFFFF             (순백 배경)
--color-surface: #F8F9FA        (카드/섹션 배경)
--color-border: #E9ECEF         (테두리)
--color-text-primary: #1A1A1A   (주 텍스트)
--color-text-secondary: #6C757D (보조 텍스트)
--color-success: #28A745        (성공/완료)
--color-heart: #FF4757          (찜 하트)
--color-kakao: #FEE500          (카카오 로그인)
```

### Typography
```
Heading 1: 24px / Bold / -0.02em
Heading 2: 20px / Bold / -0.01em
Heading 3: 17px / SemiBold
Body: 15px / Regular / 1.5 line-height
Caption: 13px / Regular / text-secondary
Tag: 12px / Medium
```

### Spacing
```
Page padding: 16px (좌우)
Card gap: 12px
Section gap: 24px
Component gap: 8px
```

---

## 작업 순서 (권장)

```
Phase 0 (초기 설정)
    ↓
Phase 9 (공통 컴포넌트 기본 구조)
    ↓
Phase 1 (Splash + Login) → Phase 2 (Onboarding)
    ↓
Phase 3 (Home Feed) ← 핵심 화면, 가장 먼저 평가
    ↓
Phase 4 (상세) → Phase 5 (탐색) → Phase 6 (찜)
    ↓
Phase 7 (봉사활동) → Phase 8 (마이페이지)
```

---

## Mock 데이터 구조

```typescript
interface Animal {
  id: string;
  name: string;
  species: '강아지' | '고양이' | '소동물' | '파충류' | '조류';
  breed: string;
  age: string;
  gender: '남' | '여';
  weight: string;
  neutered: boolean;
  personality: string[];        // 예: ['활발한', '사람좋아하는', '온순한']
  personalityScores: {
    energy: number;             // 1-5
    friendliness: number;
    trainability: number;
  };
  vaccinations: string[];
  imageUrl: string;
  shelter: {
    name: string;
    address: string;
    phone: string;
  };
  description: string;
}
```

---

## 평가 체크리스트

### 기능 동작
- [ ] Splash → Login 자동 전환
- [ ] 소셜 로그인 3종 버튼 → 온보딩 이동
- [ ] 온보딩 관심사 선택 → 홈 이동
- [ ] 홈 피드 2열 그리드 렌더링
- [ ] 카드 찜 버튼 토글
- [ ] 카드 클릭 → 상세 페이지
- [ ] 상세 페이지 정보 표시
- [ ] 보호소 연락하기 CTA
- [ ] 탐색 필터 동작
- [ ] 찜 목록 표시/제거
- [ ] 봉사 신청 플로우
- [ ] 배지/레벨 시스템
- [ ] 로그아웃 플로우

### UI/UX 품질
- [ ] 화이트 테마 일관성
- [ ] 모바일 뷰포트 최적화 (390px 기준)
- [ ] 모든 화면 전환 애니메이션
- [ ] 찜 하트 애니메이션
- [ ] 빈 상태 처리
- [ ] 하단 탭바 활성 상태
- [ ] 타이포그래피 위계
- [ ] 컬러 토큰 일관 사용

### 코드 품질
- [ ] TypeScript 타입 정의
- [ ] 컴포넌트 재사용성
- [ ] 파일 구조 정리
- [ ] Mock 데이터 분리
