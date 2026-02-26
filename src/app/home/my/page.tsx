"use client";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronRight,
  Heart,
  HandHeart,
  Award,
  Bell,
  MessageCircle,
  LogOut,
  X,
} from "lucide-react";
import { useState } from "react";
import { useFavorites, useVolunteerCount } from "@/lib/hooks";
import { badges, getUserLevel } from "@/data/volunteers";

const menuItems = [
  { icon: Award, label: "내 배지", sub: "획득한 배지 보기" },
  { icon: HandHeart, label: "봉사 이력", sub: "활동 기록 확인" },
  { icon: Bell, label: "알림 설정", sub: "푸시 알림 관리" },
  { icon: MessageCircle, label: "문의하기", sub: "1:1 채팅 상담" },
];

export default function MyPage() {
  const router = useRouter();
  const { favorites } = useFavorites();
  const { count } = useVolunteerCount();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const currentLevel = getUserLevel(count);
  const unlockedBadges = badges.filter((b) => b.unlocked).length;

  const handleLogout = () => {
    localStorage.removeItem("ld_loggedIn");
    localStorage.removeItem("ld_interests");
    setShowLogoutModal(false);
    router.push("/login");
  };

  return (
    <div className="bg-white min-h-full pb-6">
      {/* 프로필 헤더 */}
      <div
        className="px-4 pt-14 pb-6"
        style={{ background: "linear-gradient(180deg, #FFF0E8 0%, white 100%)" }}
      >
        <div className="flex items-center gap-4">
          {/* 아바타 */}
          <motion.div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-sm"
            style={{ background: "linear-gradient(135deg, #FF6B35, #FB923C)" }}
            whileTap={{ scale: 0.95 }}
          >
            🐾
          </motion.div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-lg font-bold text-gray-900">롱동 사용자</h2>
              {/* 레벨 배지 */}
              <span
                className="px-2 py-0.5 rounded-full text-xs font-bold"
                style={{ background: "#FFF0E8", color: "#FF6B35" }}
              >
                {currentLevel.icon} {currentLevel.name}
              </span>
            </div>
            <p className="text-sm text-gray-500">봉사자 · 입양 희망자</p>
          </div>
        </div>
      </div>

      {/* 활동 통계 */}
      <div className="px-4 mb-5">
        <motion.div
          className="grid grid-cols-3 gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {[
            { icon: Heart, label: "찜한 친구", value: favorites.length, color: "#FF4757" },
            { icon: HandHeart, label: "봉사 횟수", value: count, color: "#FF6B35" },
            { icon: Award, label: "배지", value: unlockedBadges, color: "#F59E0B" },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-gray-50 rounded-2xl p-3 text-center">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-2"
                style={{ background: `${color}15` }}
              >
                <Icon size={18} color={color} strokeWidth={1.8} />
              </div>
              <p className="text-xl font-bold text-gray-900">{value}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* 봉사 레벨 현황 */}
      <div className="px-4 mb-5">
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{currentLevel.icon}</span>
              <div>
                <p className="font-bold text-gray-900 text-sm">{currentLevel.name} 레벨</p>
                <p className="text-xs text-gray-400">
                  {currentLevel.maxCount === Infinity
                    ? "최고 레벨 달성!"
                    : `${currentLevel.maxCount + 1}회부터 다음 레벨`}
                </p>
              </div>
            </div>
            <span className="text-lg font-bold" style={{ color: "#FF6B35" }}>
              {count}회
            </span>
          </div>
          {currentLevel.maxCount !== Infinity && (
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(to right, #FF6B35, #FB923C)" }}
                initial={{ width: 0 }}
                animate={{
                  width: `${Math.min(
                    ((count - currentLevel.minCount) / (currentLevel.maxCount - currentLevel.minCount + 1)) * 100,
                    100
                  )}%`,
                }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
            </div>
          )}
        </div>
      </div>

      {/* 메뉴 리스트 */}
      <div className="px-4 mb-5">
        <div className="bg-gray-50 rounded-2xl overflow-hidden">
          {menuItems.map(({ icon: Icon, label, sub }, i) => (
            <motion.button
              key={label}
              className="w-full flex items-center gap-3 px-4 py-3.5 cursor-pointer text-left border-b border-gray-100 last:border-none"
              whileTap={{ backgroundColor: "#F9FAFB" }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "#FFF0E8" }}
              >
                <Icon size={18} color="#FF6B35" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{label}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
              <ChevronRight size={16} color="#9CA3AF" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* 로그아웃 */}
      <div className="px-4">
        <motion.button
          onClick={() => setShowLogoutModal(true)}
          className="w-full flex items-center justify-center gap-2 h-12 rounded-2xl cursor-pointer"
          style={{ background: "#FEF2F2" }}
          whileTap={{ scale: 0.98 }}
        >
          <LogOut size={18} color="#EF4444" strokeWidth={2} />
          <span className="font-semibold text-sm" style={{ color: "#EF4444" }}>
            로그아웃
          </span>
        </motion.button>
        <p className="text-center text-[11px] text-gray-300 mt-3">버전 1.0.0</p>
      </div>

      {/* 로그아웃 확인 모달 */}
      <AnimatePresence>
        {showLogoutModal && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutModal(false)}
            />
            <motion.div
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white rounded-t-3xl px-6 pt-6 pb-8 z-50 safe-bottom"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 text-lg">로그아웃</h3>
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="cursor-pointer"
                >
                  <X size={20} color="#6B7280" />
                </button>
              </div>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                로그아웃하면 찜 목록과 봉사 기록이<br />
                초기화될 수 있어요. 계속할까요?
              </p>
              <div className="flex gap-3">
                <motion.button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 h-12 rounded-2xl font-semibold text-sm cursor-pointer"
                  style={{ background: "#F3F4F6", color: "#374151" }}
                  whileTap={{ scale: 0.97 }}
                >
                  취소
                </motion.button>
                <motion.button
                  onClick={handleLogout}
                  className="flex-[1.5] h-12 rounded-2xl font-semibold text-sm text-white cursor-pointer"
                  style={{ background: "#EF4444" }}
                  whileTap={{ scale: 0.97 }}
                >
                  로그아웃
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
