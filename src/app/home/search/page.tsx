"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import AnimalCard from "@/components/AnimalCard";
import { useFavorites } from "@/lib/hooks";
import { animals } from "@/data/animals";

const speciesFilters = ["전체", "강아지", "고양이", "소동물", "파충류", "조류"];
const personalityFilters = ["활발한", "온순한", "독립적인", "사람좋아하는", "영리한", "조용한"];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [activeSpecies, setActiveSpecies] = useState("전체");
  const [activePersonality, setActivePersonality] = useState<string[]>([]);
  const [showFilter, setShowFilter] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  const togglePersonality = (tag: string) => {
    setActivePersonality((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filtered = animals.filter((a) => {
    const matchQuery =
      query === "" ||
      a.name.includes(query) ||
      a.breed.includes(query) ||
      a.personality.some((p) => p.includes(query));
    const matchSpecies =
      activeSpecies === "전체" || a.species === activeSpecies;
    const matchPersonality =
      activePersonality.length === 0 ||
      activePersonality.some((p) => a.personality.includes(p));
    return matchQuery && matchSpecies && matchPersonality;
  });

  return (
    <div className="bg-white min-h-full">
      {/* 헤더 */}
      <div className="sticky top-0 z-40 bg-white pt-14 px-4 pb-3 border-b border-gray-50">
        <h1 className="text-xl font-bold text-gray-900 mb-3">탐색</h1>

        {/* 검색 바 */}
        <div className="flex gap-2">
          <div className="flex-1 flex items-center gap-2 bg-gray-100 rounded-2xl px-4 h-11">
            <Search size={16} color="#9CA3AF" strokeWidth={2} />
            <input
              type="text"
              placeholder="이름, 품종, 성격으로 검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
            />
            {query && (
              <button onClick={() => setQuery("")} className="cursor-pointer">
                <X size={14} color="#9CA3AF" />
              </button>
            )}
          </div>
          <motion.button
            onClick={() => setShowFilter(true)}
            className="w-11 h-11 rounded-2xl flex items-center justify-center cursor-pointer relative"
            style={{
              background: activePersonality.length > 0 ? "#FF6B35" : "#F3F4F6",
            }}
            whileTap={{ scale: 0.93 }}
          >
            <SlidersHorizontal
              size={18}
              color={activePersonality.length > 0 ? "white" : "#374151"}
              strokeWidth={2}
            />
            {activePersonality.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                {activePersonality.length}
              </span>
            )}
          </motion.button>
        </div>

        {/* 종류 필터 */}
        <div className="flex gap-2 overflow-x-auto pt-3 pb-0.5">
          {speciesFilters.map((f) => {
            const isActive = f === activeSpecies;
            return (
              <motion.button
                key={f}
                onClick={() => setActiveSpecies(f)}
                className="flex-shrink-0 px-3.5 h-7 rounded-full text-xs font-medium cursor-pointer"
                style={{
                  background: isActive ? "#FF6B35" : "#F3F4F6",
                  color: isActive ? "#FFFFFF" : "#6B7280",
                }}
                whileTap={{ scale: 0.93 }}
              >
                {f}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 결과 */}
      <div className="px-4 pt-4">
        <p className="text-sm text-gray-500 mb-4">
          <span className="font-semibold text-gray-900">{filtered.length}마리</span> 검색됨
        </p>

        {filtered.length > 0 ? (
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
        ) : (
          <motion.div
            className="flex flex-col items-center py-20 gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="text-5xl">🔍</span>
            <p className="font-semibold text-gray-700">검색 결과가 없어요</p>
            <p className="text-sm text-gray-400">다른 키워드로 검색해보세요</p>
            <motion.button
              onClick={() => { setQuery(""); setActiveSpecies("전체"); setActivePersonality([]); }}
              className="mt-2 px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer"
              style={{ background: "#FFF0E8", color: "#FF6B35" }}
              whileTap={{ scale: 0.95 }}
            >
              전체 보기
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* 필터 바텀시트 */}
      <AnimatePresence>
        {showFilter && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/40 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilter(false)}
            />
            <motion.div
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white rounded-t-3xl p-6 z-50 safe-bottom"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 text-lg">성격 필터</h3>
                <button onClick={() => setShowFilter(false)} className="cursor-pointer">
                  <X size={20} color="#6B7280" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {personalityFilters.map((tag) => {
                  const isActive = activePersonality.includes(tag);
                  return (
                    <motion.button
                      key={tag}
                      onClick={() => togglePersonality(tag)}
                      className="px-4 h-9 rounded-full text-sm font-medium cursor-pointer"
                      style={{
                        background: isActive ? "#FF6B35" : "#F3F4F6",
                        color: isActive ? "white" : "#374151",
                      }}
                      whileTap={{ scale: 0.93 }}
                    >
                      {tag}
                    </motion.button>
                  );
                })}
              </div>
              <div className="flex gap-3">
                <motion.button
                  onClick={() => { setActivePersonality([]); setShowFilter(false); }}
                  className="flex-1 h-12 rounded-2xl font-semibold text-sm cursor-pointer"
                  style={{ background: "#F3F4F6", color: "#374151" }}
                  whileTap={{ scale: 0.97 }}
                >
                  초기화
                </motion.button>
                <motion.button
                  onClick={() => setShowFilter(false)}
                  className="flex-[2] h-12 rounded-2xl font-semibold text-sm text-white cursor-pointer"
                  style={{ background: "#FF6B35" }}
                  whileTap={{ scale: 0.97 }}
                >
                  적용하기
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
