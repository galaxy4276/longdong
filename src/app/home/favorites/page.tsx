"use client";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Heart, ChevronRight } from "lucide-react";
import { useFavorites } from "@/lib/hooks";
import { animals } from "@/data/animals";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();
  const router = useRouter();
  const favAnimals = animals.filter((a) => favorites.includes(a.id));

  return (
    <div className="bg-white min-h-full">
      {/* 헤더 */}
      <div className="px-4 pt-14 pb-4 border-b border-gray-50">
        <h1 className="text-xl font-bold text-gray-900">찜 목록</h1>
        {favAnimals.length > 0 && (
          <p className="text-sm text-gray-400 mt-1">
            {favAnimals.length}마리의 친구를 찜했어요
          </p>
        )}
      </div>

      {/* 빈 상태 */}
      {favAnimals.length === 0 && (
        <motion.div
          className="flex flex-col items-center justify-center py-28 px-6 gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{ background: "#FFF0E8" }}
          >
            <Heart size={36} color="#FF6B35" strokeWidth={1.5} />
          </div>
          <div className="text-center">
            <p className="font-bold text-gray-800 text-lg mb-1">
              아직 찜한 친구가 없어요
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              마음에 드는 친구의 하트를 눌러<br />찜 목록에 추가해보세요
            </p>
          </div>
          <motion.button
            onClick={() => router.push("/home")}
            className="flex items-center gap-1 px-6 py-3 rounded-full font-semibold text-sm cursor-pointer mt-2"
            style={{ background: "#FF6B35", color: "white" }}
            whileTap={{ scale: 0.97 }}
          >
            친구 찾으러 가기
            <ChevronRight size={16} strokeWidth={2.5} />
          </motion.button>
        </motion.div>
      )}

      {/* 찜 목록 */}
      <div className="px-4 pt-3 pb-6">
        <AnimatePresence>
          {favAnimals.map((animal, i) => (
            <motion.div
              key={animal.id}
              layout
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex items-center gap-3 py-3 border-b border-gray-50 cursor-pointer"
              onClick={() => router.push(`/detail/${animal.id}`)}
            >
              {/* 사진 */}
              <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                <img
                  src={animal.imageUrl}
                  alt={animal.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* 정보 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="font-bold text-gray-900">{animal.name}</span>
                  <span className="text-xs text-gray-400">{animal.age}</span>
                  <span className="text-xs text-gray-400">
                    {animal.gender === "남" ? "♂" : "♀"}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mb-1.5">{animal.breed}</p>
                <div className="flex flex-wrap gap-1">
                  {animal.personality.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded-full"
                      style={{ background: "#FFF0E8", color: "#FF6B35" }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-gray-400 mt-1 truncate">
                  {animal.shelter.name}
                </p>
              </div>

              {/* 찜 해제 버튼 */}
              <motion.button
                className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
                style={{ background: "#FFF0E8" }}
                whileTap={{ scale: 0.85 }}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(animal.id);
                }}
              >
                <Heart size={16} fill="#FF4757" color="#FF4757" />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
