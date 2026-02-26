import { Volunteer, Badge, UserLevel } from "@/lib/types";

export const volunteers: Volunteer[] = [
  {
    id: "v1",
    shelterName: "서울 동물보호센터",
    date: "2026-03-01",
    time: "10:00 - 13:00",
    address: "서울시 마포구 월드컵로 212",
    spotsLeft: 3,
    description: "강아지 산책 및 놀아주기 봉사",
  },
  {
    id: "v2",
    shelterName: "경기 유기동물보호소",
    date: "2026-03-03",
    time: "14:00 - 17:00",
    address: "경기도 성남시 분당구 정자로 45",
    spotsLeft: 5,
    description: "보호소 청소 및 동물 돌봄 봉사",
  },
  {
    id: "v3",
    shelterName: "인천 동물사랑센터",
    date: "2026-03-05",
    time: "09:00 - 12:00",
    address: "인천시 남동구 구월로 123",
    spotsLeft: 2,
    description: "유기견 목욕 및 그루밍 봉사",
  },
  {
    id: "v4",
    shelterName: "부산 유기견보호센터",
    date: "2026-03-08",
    time: "13:00 - 16:00",
    address: "부산시 해운대구 해운대로 567",
    spotsLeft: 4,
    description: "동물 사진 촬영 봉사 (AI 보정용)",
  },
  {
    id: "v5",
    shelterName: "대전 동물보호센터",
    date: "2026-03-10",
    time: "10:00 - 13:00",
    address: "대전시 유성구 대학로 99",
    spotsLeft: 6,
    description: "보호소 환경 개선 및 시설 정비 봉사",
  },
];

export const badges: Badge[] = [
  { id: "b1", name: "첫 발걸음", icon: "footprints", description: "첫 봉사 완료", requirement: 1, unlocked: true },
  { id: "b2", name: "따뜻한 손길", icon: "hand-heart", description: "봉사 5회 달성", requirement: 5, unlocked: true },
  { id: "b3", name: "든든한 친구", icon: "shield-heart", description: "봉사 10회 달성", requirement: 10, unlocked: false },
  { id: "b4", name: "수호천사", icon: "sparkles", description: "봉사 20회 달성", requirement: 20, unlocked: false },
  { id: "b5", name: "전설의 봉사자", icon: "crown", description: "봉사 50회 달성", requirement: 50, unlocked: false },
];

export const levels: UserLevel[] = [
  { level: 1, name: "씨앗", icon: "🌱", minCount: 0, maxCount: 4 },
  { level: 2, name: "새싹", icon: "🌿", minCount: 5, maxCount: 14 },
  { level: 3, name: "나무", icon: "🌳", minCount: 15, maxCount: 29 },
  { level: 4, name: "숲", icon: "🌲", minCount: 30, maxCount: Infinity },
];

export function getUserLevel(count: number): UserLevel {
  return levels.find((l) => count >= l.minCount && count <= l.maxCount) || levels[0];
}
