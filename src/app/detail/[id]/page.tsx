"use client";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronLeft,
  Heart,
  Phone,
  MapPin,
  Shield,
  Weight,
  CheckCircle2,
  X,
} from "lucide-react";
import { useState } from "react";
import PersonalityBar from "@/components/PersonalityBar";
import { useFavorites } from "@/lib/hooks";
import { animals } from "@/data/animals";

export default function AnimalDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const animal = animals.find((a) => a.id === id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  if (!animal) {
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <p className="text-gray-400">동물 정보를 찾을 수 없어요.</p>
      </div>
    );
  }

  const allPhotos = [animal.imageUrl, ...animal.thumbnails];
  const fav = isFavorite(animal.id);

  const handleFav = () => {
    toggleFavorite(animal.id);
    if (!fav) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
  };

  const handleContact = () => {
    setShowContactModal(true);
  };

  return (
    <div className="min-h-dvh bg-white">
      {/* 히어로 이미지 영역 */}
      <div className="relative h-[55vh] bg-gray-100">
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedPhoto}
            src={allPhotos[selectedPhoto]}
            alt={animal.name}
            className="w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        </AnimatePresence>

        {/* 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/10" />

        {/* 뒤로가기 버튼 */}
        <motion.button
          className="absolute top-14 left-4 w-10 h-10 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center cursor-pointer shadow-sm"
          whileTap={{ scale: 0.9 }}
          onClick={() => router.back()}
        >
          <ChevronLeft size={22} color="#1A1A1A" strokeWidth={2} />
        </motion.button>

        {/* 찜하기 버튼 */}
        <motion.button
          className="absolute top-14 right-4 w-10 h-10 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center cursor-pointer shadow-sm"
          whileTap={{ scale: 0.85 }}
          transition={{ type: "spring", stiffness: 400 }}
          onClick={handleFav}
        >
          <Heart
            size={20}
            fill={fav ? "#FF4757" : "none"}
            color={fav ? "#FF4757" : "#374151"}
            strokeWidth={2}
          />
        </motion.button>

        {/* 썸네일 선택 */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          {allPhotos.slice(0, 4).map((photo, i) => (
            <motion.button
              key={i}
              onClick={() => setSelectedPhoto(i)}
              className="w-12 h-12 rounded-xl overflow-hidden border-2 cursor-pointer"
              style={{
                borderColor: selectedPhoto === i ? "#FF6B35" : "rgba(255,255,255,0.6)",
              }}
              whileTap={{ scale: 0.93 }}
            >
              <img src={photo} alt="" className="w-full h-full object-cover" />
            </motion.button>
          ))}
        </div>
      </div>

      {/* 정보 패널 */}
      <motion.div
        className="relative -mt-6 rounded-t-3xl bg-white px-5 pt-6 pb-28 z-10"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* 핸들 바 */}
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />

        {/* 이름 + 기본 정보 */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{animal.name}</h1>
            <p className="text-gray-500 text-sm">{animal.breed}</p>
          </div>
          <div
            className="px-3 py-1.5 rounded-full text-sm font-semibold"
            style={{ background: "#FFF0E8", color: "#FF6B35" }}
          >
            {animal.species}
          </div>
        </div>

        {/* 기본 정보 그리드 */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { icon: "🎂", label: "나이", value: animal.age },
            { icon: animal.gender === "남" ? "♂" : "♀", label: "성별", value: animal.gender === "남" ? "남아" : "여아" },
            { icon: "⚕️", label: "중성화", value: animal.neutered ? "완료" : "미완료" },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 rounded-2xl p-3 text-center">
              <div className="text-xl mb-1">{item.icon}</div>
              <p className="text-[10px] text-gray-400 mb-0.5">{item.label}</p>
              <p className="text-sm font-semibold text-gray-800">{item.value}</p>
            </div>
          ))}
        </div>

        {/* 성격 설명 */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-1.5">
            {animal.personality.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-sm font-medium"
                style={{ background: "#FFF0E8", color: "#FF6B35" }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* 성격 지표 */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-4 text-base">성격 지표</h3>
          <div className="flex flex-col gap-4">
            <PersonalityBar label="에너지" value={animal.personalityScores.energy} delay={0.1} />
            <PersonalityBar label="친화력" value={animal.personalityScores.friendliness} delay={0.2} />
            <PersonalityBar label="훈련도" value={animal.personalityScores.trainability} delay={0.3} />
          </div>
        </div>

        {/* 소개글 */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-2 text-base">소개</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{animal.description}</p>
        </div>

        {/* 건강 정보 */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-3 text-base">건강 정보</h3>
          <div className="flex flex-col gap-2">
            {animal.vaccinations.length > 0 ? (
              animal.vaccinations.map((vac) => (
                <div key={vac} className="flex items-center gap-2">
                  <CheckCircle2 size={16} color="#28A745" strokeWidth={2} />
                  <span className="text-sm text-gray-700">{vac} 접종 완료</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400">예방접종 정보 없음</p>
            )}
          </div>
        </div>

        {/* 보호소 정보 카드 */}
        <div className="bg-gray-50 rounded-2xl p-4 mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Shield size={16} color="#FF6B35" strokeWidth={2} />
            <h3 className="font-bold text-gray-900 text-sm">보호소 정보</h3>
          </div>
          <p className="font-semibold text-gray-800 text-sm mb-1">{animal.shelter.name}</p>
          <div className="flex items-start gap-1.5 mb-1">
            <MapPin size={13} color="#9CA3AF" className="mt-0.5 flex-shrink-0" />
            <span className="text-xs text-gray-500">{animal.shelter.address}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone size={13} color="#9CA3AF" className="flex-shrink-0" />
            <span className="text-xs text-gray-500">{animal.shelter.phone}</span>
          </div>
        </div>
      </motion.div>

      {/* 하단 CTA 버튼 */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white border-t border-gray-100 px-4 py-3 safe-bottom z-20">
        <div className="flex gap-3">
          <motion.button
            className="flex-1 h-13 rounded-2xl flex items-center justify-center gap-2 cursor-pointer font-semibold text-sm"
            style={{ background: "#FFF0E8", color: "#FF6B35" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleFav}
          >
            <Heart size={18} fill={fav ? "#FF6B35" : "none"} color="#FF6B35" strokeWidth={2} />
            {fav ? "찜 완료" : "찜하기"}
          </motion.button>
          <motion.button
            className="flex-[2] h-13 rounded-2xl flex items-center justify-center gap-2 cursor-pointer font-semibold text-sm text-white"
            style={{ background: "#2563EB" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleContact}
          >
            <Phone size={18} color="white" strokeWidth={2} />
            보호소 연락하기
          </motion.button>
        </div>
      </div>

      {/* 연락하기 모달 */}
      <AnimatePresence>
        {showContactModal && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContactModal(false)}
            />
            <motion.div
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white rounded-t-3xl p-6 z-40 safe-bottom"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 text-lg">보호소 연락하기</h3>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
                >
                  <X size={16} color="#6B7280" />
                </button>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 mb-5">
                <p className="font-semibold text-gray-800 mb-1">{animal.shelter.name}</p>
                <p className="text-sm text-gray-500 mb-1">{animal.shelter.address}</p>
                <p className="text-lg font-bold" style={{ color: "#2563EB" }}>
                  {animal.shelter.phone}
                </p>
              </div>
              <p className="text-xs text-gray-400 text-center mb-4">
                운영시간 평일 09:00 ~ 18:00 (주말 10:00 ~ 17:00)
              </p>
              <motion.a
                href={`tel:${animal.shelter.phone.replace(/-/g, "")}`}
                className="block w-full h-14 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
                style={{ background: "#2563EB" }}
                whileTap={{ scale: 0.97 }}
              >
                <Phone size={20} color="white" />
                전화하기
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 찜 완료 토스트 */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm font-medium px-5 py-3 rounded-full shadow-lg z-50 flex items-center gap-2"
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <Heart size={14} fill="white" color="white" />
            찜 목록에 추가되었어요!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
