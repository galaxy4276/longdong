"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Bell, PawPrint } from "lucide-react";
import AnimalCard from "@/components/AnimalCard";
import { useFavorites } from "@/lib/hooks";
import { animals } from "@/data/animals";

const filters = ["전체", "강아지", "고양이", "소동물", "파충류", "조류"];

export default function HomeFeed() {
  const [activeFilter, setActiveFilter] = useState("전체");
  const { isFavorite, toggleFavorite } = useFavorites();

  const filtered =
    activeFilter === "전체"
      ? animals
      : animals.filter((a) => a.species === activeFilter);

  return (
    <div className="bg-white">
      {/* 상단 헤더 */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-50 px-4 pt-14 pb-3">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #FF6B35, #FB923C)" }}
            >
              <PawPrint size={16} color="white" strokeWidth={2} />
            </div>
            <h1 className="text-xl font-bold text-gray-900">롱동</h1>
          </div>
          <motion.button
            className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center cursor-pointer relative"
            whileTap={{ scale: 0.9 }}
          >
            <Bell size={18} color="#374151" strokeWidth={1.8} />
            {/* 알림 뱃지 */}
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
              style={{ background: "#FF4757" }}
            />
          </motion.button>
        </div>

        {/* 카테고리 필터 */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
          {filters.map((f) => {
            const isActive = f === activeFilter;
            return (
              <motion.button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="flex-shrink-0 px-4 h-8 rounded-full text-sm font-medium cursor-pointer transition-all"
                style={{
                  background: isActive ? "#FF6B35" : "#F3F4F6",
                  color: isActive ? "#FFFFFF" : "#6B7280",
                }}
                whileTap={{ scale: 0.94 }}
              >
                {f}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 피드 헤더 텍스트 */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          <span className="font-semibold text-gray-900">{filtered.length}마리</span>의 친구가 기다려요
        </p>
        <span className="text-xs text-gray-400">AI 보정 사진</span>
      </div>

      {/* 2열 그리드 피드 (Masonry 스타일) */}
      <div className="px-4 pb-6">
        <div className="columns-2 gap-3">
          {filtered.map((animal, i) => (
            <div key={animal.id} className="break-inside-avoid mb-3">
              <AnimalCard
                animal={animal}
                isFavorite={isFavorite(animal.id)}
                onToggleFavorite={toggleFavorite}
                index={i}
              />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <motion.div
            className="flex flex-col items-center py-20 gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="text-5xl">🐾</span>
            <p className="text-gray-400 text-sm">해당 종류의 친구가 없어요</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
