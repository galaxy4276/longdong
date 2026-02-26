"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Clock, Users, X, CheckCircle, Star } from "lucide-react";
import { useVolunteerCount, useAppliedVolunteers } from "@/lib/hooks";
import { volunteers, badges, getUserLevel } from "@/data/volunteers";

export default function VolunteerPage() {
  const { count, addCount } = useVolunteerCount();
  const { applyVolunteer, isApplied } = useAppliedVolunteers();
  const [applyTarget, setApplyTarget] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const currentLevel = getUserLevel(count);
  const nextLevel = getUserLevel(count + 1);
  const progressToNext = currentLevel.maxCount === Infinity
    ? 1
    : (count - currentLevel.minCount) / (currentLevel.maxCount - currentLevel.minCount + 1);

  const handleApply = (id: string) => {
    setApplyTarget(null);
    applyVolunteer(id);
    addCount();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  return (
    <div className="bg-white min-h-full">
      {/* 헤더 */}
      <div className="px-4 pt-14 pb-0">
        <h1 className="text-xl font-bold text-gray-900 mb-4">봉사활동</h1>
      </div>

      {/* 봉사 현황 카드 */}
      <div className="px-4 mb-5">
        <motion.div
          className="rounded-3xl p-5 text-white relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #FF6B35 0%, #FB923C 80%)" }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* 배경 원 */}
          <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full bg-white/10" />
          <div className="absolute -bottom-8 -left-4 w-24 h-24 rounded-full bg-white/10" />

          <div className="flex items-center justify-between relative z-10">
            {/* 왼쪽: 레벨 + 카운트 */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{currentLevel.icon}</span>
                <span className="font-bold text-xl">{currentLevel.name}</span>
              </div>
              <p className="text-white/80 text-sm mb-3">총 봉사 횟수</p>
              <div className="flex items-end gap-1">
                <span className="text-4xl font-bold">{count}</span>
                <span className="text-white/70 text-base mb-1">회</span>
              </div>
            </div>

            {/* 오른쪽: 프로그레스 링 */}
            <div className="relative w-20 h-20">
              <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="6" />
                <circle
                  cx="40" cy="40" r="34"
                  fill="none" stroke="white" strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 34}`}
                  strokeDashoffset={`${2 * Math.PI * 34 * (1 - Math.min(progressToNext, 1))}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Star size={16} color="white" fill="white" />
                <span className="text-[10px] text-white font-semibold mt-0.5">
                  {currentLevel.maxCount === Infinity ? "MAX" : `${count}/${currentLevel.maxCount + 1}`}
                </span>
              </div>
            </div>
          </div>

          {/* 다음 레벨 진행바 */}
          {currentLevel.maxCount !== Infinity && (
            <div className="mt-4 relative z-10">
              <div className="flex justify-between text-xs text-white/70 mb-1.5">
                <span>다음 레벨까지</span>
                <span>{currentLevel.maxCount + 1 - count}회 남음</span>
              </div>
              <div className="h-1.5 bg-white/25 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressToNext * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* 배지 섹션 */}
      <div className="px-4 mb-5">
        <h3 className="font-bold text-gray-900 mb-3">보유 배지</h3>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.id}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 w-16"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.07 }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background: badge.unlocked ? "linear-gradient(135deg, #FF6B35, #FB923C)" : "#F3F4F6",
                }}
              >
                {badge.unlocked ? (
                  <CheckCircle size={24} color="white" fill="white" strokeWidth={1.5} />
                ) : (
                  <span className="text-xl">🔒</span>
                )}
              </div>
              <span className="text-[10px] text-center text-gray-500 leading-tight">
                {badge.name}
              </span>
              {!badge.unlocked && (
                <span className="text-[9px] text-gray-400">{badge.requirement}회~</span>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* 봉사 일정 목록 */}
      <div className="px-4 pb-6">
        <h3 className="font-bold text-gray-900 mb-3">봉사 일정</h3>
        <div className="flex flex-col gap-3">
          {volunteers.map((vol, i) => {
            const applied = isApplied(vol.id);
            return (
              <motion.div
                key={vol.id}
                className="bg-gray-50 rounded-2xl p-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 text-sm mb-0.5">{vol.shelterName}</p>
                    <p className="text-xs text-gray-500">{vol.description}</p>
                  </div>
                  {applied && (
                    <span
                      className="flex-shrink-0 ml-2 px-2 py-1 rounded-full text-[10px] font-semibold"
                      style={{ background: "#DCFCE7", color: "#16A34A" }}
                    >
                      신청완료
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} color="#9CA3AF" />
                    <span className="text-xs text-gray-500">
                      {vol.date} · {vol.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} color="#9CA3AF" />
                    <span className="text-xs text-gray-500 truncate">{vol.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={12} color="#9CA3AF" />
                    <span className="text-xs text-gray-500">잔여 자리 {vol.spotsLeft}명</span>
                  </div>
                </div>

                <motion.button
                  onClick={() => !applied && setApplyTarget(vol.id)}
                  disabled={applied}
                  className="w-full h-10 rounded-xl font-semibold text-sm cursor-pointer"
                  style={{
                    background: applied ? "#F3F4F6" : "#FF6B35",
                    color: applied ? "#9CA3AF" : "white",
                  }}
                  whileTap={applied ? {} : { scale: 0.97 }}
                >
                  {applied ? "신청 완료" : "봉사 신청하기"}
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 신청 확인 모달 */}
      <AnimatePresence>
        {applyTarget && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setApplyTarget(null)}
            />
            <motion.div
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white rounded-t-3xl px-6 pt-6 pb-8 z-50 safe-bottom"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 text-lg">봉사 신청</h3>
                <button onClick={() => setApplyTarget(null)} className="cursor-pointer">
                  <X size={20} color="#6B7280" />
                </button>
              </div>
              {(() => {
                const vol = volunteers.find((v) => v.id === applyTarget);
                if (!vol) return null;
                return (
                  <>
                    <div className="bg-gray-50 rounded-2xl p-4 mb-5">
                      <p className="font-bold text-gray-900 mb-1">{vol.shelterName}</p>
                      <p className="text-sm text-gray-500">{vol.date} · {vol.time}</p>
                      <p className="text-sm text-gray-500 mt-1">{vol.description}</p>
                    </div>
                    <p className="text-xs text-gray-400 text-center mb-4">
                      신청 후 보호소에서 개별 연락이 올 수 있어요
                    </p>
                    <div className="flex gap-3">
                      <motion.button
                        onClick={() => setApplyTarget(null)}
                        className="flex-1 h-12 rounded-2xl font-semibold text-sm cursor-pointer"
                        style={{ background: "#F3F4F6", color: "#374151" }}
                        whileTap={{ scale: 0.97 }}
                      >
                        취소
                      </motion.button>
                      <motion.button
                        onClick={() => handleApply(applyTarget)}
                        className="flex-[2] h-12 rounded-2xl font-semibold text-sm text-white cursor-pointer"
                        style={{ background: "#FF6B35" }}
                        whileTap={{ scale: 0.97 }}
                      >
                        신청하기
                      </motion.button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 신청 완료 토스트 */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-full shadow-lg z-50 flex items-center gap-2"
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <CheckCircle size={16} color="#4ADE80" fill="#4ADE80" strokeWidth={0} />
            봉사 신청이 완료되었어요! 🎉
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
