"use client";
import { motion } from "motion/react";

interface PersonalityBarProps {
  label: string;
  value: number; // 1-5
  delay?: number;
}

export default function PersonalityBar({
  label,
  value,
  delay = 0,
}: PersonalityBarProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-gray-600 w-14 flex-shrink-0">{label}</span>
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(value / 5) * 100}%` }}
          transition={{ duration: 0.6, delay, ease: "easeOut" }}
          style={{
            background: "linear-gradient(to right, #FF6B35, #FB923C)",
          }}
        />
      </div>
      <div className="flex gap-0.5 w-14 justify-end">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              background: i < value ? "#FF6B35" : "#E5E7EB",
            }}
          />
        ))}
      </div>
    </div>
  );
}
