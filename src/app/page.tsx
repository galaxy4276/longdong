"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { PawPrint } from "lucide-react";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      const isLoggedIn = localStorage.getItem("ld_loggedIn");
      router.push(isLoggedIn ? "/home" : "/login");
    }, 2400);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh bg-white select-none overflow-hidden">
      {/* 배경 글로우 */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full"
        style={{ background: "radial-gradient(circle, #FFF0E8 0%, transparent 70%)" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      <motion.div
        className="flex flex-col items-center gap-4 relative z-10"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* 로고 아이콘 */}
        <motion.div
          className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-xl"
          style={{ background: "linear-gradient(135deg, #FF6B35 0%, #FB923C 100%)" }}
          initial={{ scale: 0.5, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
        >
          <PawPrint size={44} color="white" strokeWidth={1.8} />
        </motion.div>

        {/* 앱 이름 */}
        <motion.div
          className="flex flex-col items-center gap-1.5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">롱동</h1>
          <p className="text-sm text-gray-400 font-medium">유기동물 입양 연결 플랫폼</p>
        </motion.div>
      </motion.div>

      {/* 하단 로딩 인디케이터 */}
      <motion.div
        className="absolute bottom-20 flex gap-2 items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: "#FF6B35" }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              delay: i * 0.25,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}
