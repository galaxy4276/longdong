"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight } from "lucide-react";

const categories = [
  { id: "dog", label: "강아지", emoji: "🐶" },
  { id: "cat", label: "고양이", emoji: "🐱" },
  { id: "small", label: "소동물", emoji: "🐹" },
  { id: "reptile", label: "파충류", emoji: "🦎" },
  { id: "bird", label: "조류", emoji: "🐦" },
  { id: "all", label: "모두", emoji: "🐾" },
];

export default function Onboarding() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  const toggle = (id: string) => {
    if (id === "all") {
      setSelected(["all"]);
      return;
    }
    setSelected((prev) => {
      const withoutAll = prev.filter((p) => p !== "all");
      return withoutAll.includes(id)
        ? withoutAll.filter((p) => p !== id)
        : [...withoutAll, id];
    });
  };

  const handleStart = () => {
    localStorage.setItem("ld_interests", JSON.stringify(selected));
    router.push("/home");
  };

  return (
    <div className="flex flex-col min-h-dvh bg-white px-6 pt-16 pb-10">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="text-sm font-medium mb-2" style={{ color: "#FF6B35" }}>
          관심사 선택
        </p>
        <h1 className="text-2xl font-bold text-gray-900 leading-snug">
          어떤 친구에<br />관심이 있으세요?
        </h1>
        <p className="text-gray-400 text-sm mt-2">
          중복 선택 가능해요. 언제든 바꿀 수 있어요.
        </p>
      </motion.div>

      {/* 카테고리 칩 그리드 */}
      <div className="grid grid-cols-3 gap-3 mb-auto">
        {categories.map((cat, i) => {
          const isSelected = selected.includes(cat.id);
          return (
            <motion.button
              key={cat.id}
              onClick={() => toggle(cat.id)}
              className="flex flex-col items-center justify-center gap-2 h-[90px] rounded-2xl cursor-pointer transition-all"
              style={{
                background: isSelected ? "#FFF0E8" : "#F8F9FA",
                border: isSelected ? "2px solid #FF6B35" : "2px solid transparent",
              }}
              whileTap={{ scale: 0.93 }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 + i * 0.06 }}
            >
              <motion.span
                className="text-3xl"
                animate={{ scale: isSelected ? 1.15 : 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
              >
                {cat.emoji}
              </motion.span>
              <span
                className="text-sm font-semibold"
                style={{ color: isSelected ? "#FF6B35" : "#6B7280" }}
              >
                {cat.label}
              </span>
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: "#FF6B35" }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <span className="text-white text-[10px] font-bold">✓</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {/* 선택 안내 */}
      <motion.p
        className="text-center text-sm text-gray-400 my-6"
        animate={{ opacity: selected.length > 0 ? 0 : 1 }}
      >
        최소 1개 이상 선택해 주세요
      </motion.p>

      {/* 시작하기 버튼 */}
      <motion.button
        onClick={handleStart}
        disabled={selected.length === 0}
        className="w-full h-14 rounded-2xl font-bold text-base flex items-center justify-center gap-2 cursor-pointer transition-all"
        style={{
          background: selected.length > 0 ? "#FF6B35" : "#E5E7EB",
          color: selected.length > 0 ? "#FFFFFF" : "#9CA3AF",
        }}
        whileTap={selected.length > 0 ? { scale: 0.97 } : {}}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        시작하기
        <ChevronRight size={20} strokeWidth={2.5} />
      </motion.button>
    </div>
  );
}
