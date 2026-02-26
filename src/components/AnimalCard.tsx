"use client";
import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { Animal } from "@/lib/types";

interface AnimalCardProps {
  animal: Animal;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  index?: number;
}

export default function AnimalCard({
  animal,
  isFavorite,
  onToggleFavorite,
  index = 0,
}: AnimalCardProps) {
  const router = useRouter();
  const aspectRatio = index % 2 === 0 ? "3/4" : "4/5";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
      className="rounded-2xl overflow-hidden bg-white shadow-sm cursor-pointer active:scale-[0.98] transition-transform"
      onClick={() => router.push(`/detail/${animal.id}`)}
    >
      <div className="relative" style={{ aspectRatio }}>
        <img
          src={animal.imageUrl}
          alt={animal.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* 그라데이션 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

        {/* 찜 버튼 */}
        <motion.button
          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center cursor-pointer shadow-sm"
          whileTap={{ scale: 0.8 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(animal.id);
          }}
          aria-label={isFavorite ? "찜 해제" : "찜하기"}
        >
          <Heart
            size={14}
            fill={isFavorite ? "#FF4757" : "none"}
            color={isFavorite ? "#FF4757" : "#9CA3AF"}
            strokeWidth={2}
          />
        </motion.button>

        {/* 종 배지 */}
        <div className="absolute top-2 left-2 bg-white/85 backdrop-blur-sm rounded-full px-2 py-0.5">
          <span className="text-[10px] font-medium text-gray-600">
            {animal.species}
          </span>
        </div>
      </div>

      <div className="p-2.5">
        <div className="flex items-center gap-1 mb-1.5">
          <span className="font-semibold text-gray-900 text-sm">
            {animal.name}
          </span>
          <span className="text-gray-400 text-xs">·</span>
          <span className="text-gray-400 text-xs">{animal.age}</span>
          <span className="text-gray-400 text-xs">{animal.gender === "남" ? "♂" : "♀"}</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {animal.personality.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-gray-500 bg-gray-100 rounded-full px-1.5 py-0.5"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
