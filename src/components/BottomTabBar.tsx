"use client";
import { usePathname, useRouter } from "next/navigation";
import { Home, Search, Heart, HandHeart, User } from "lucide-react";
import { motion } from "motion/react";

const tabs = [
  { icon: Home, label: "홈", path: "/home" },
  { icon: Search, label: "탐색", path: "/home/search" },
  { icon: Heart, label: "찜", path: "/home/favorites" },
  { icon: HandHeart, label: "봉사", path: "/home/volunteer" },
  { icon: User, label: "MY", path: "/home/my" },
];

export default function BottomTabBar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white border-t border-gray-100 z-50 safe-bottom">
      <div className="flex items-center justify-around h-16 px-1">
        {tabs.map(({ icon: Icon, label, path }) => {
          const isActive = pathname === path;
          return (
            <button
              key={path}
              onClick={() => router.push(path)}
              className="flex flex-col items-center gap-0.5 flex-1 py-2 cursor-pointer min-h-[44px]"
            >
              <motion.div
                animate={{ scale: isActive ? 1.15 : 1 }}
                transition={{ duration: 0.15, type: "spring", stiffness: 400 }}
              >
                <Icon
                  size={24}
                  fill={isActive ? "#FF6B35" : "none"}
                  color={isActive ? "#FF6B35" : "#9CA3AF"}
                  strokeWidth={isActive ? 2 : 1.8}
                />
              </motion.div>
              <span
                className="text-[10px] font-medium"
                style={{ color: isActive ? "#FF6B35" : "#9CA3AF" }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
