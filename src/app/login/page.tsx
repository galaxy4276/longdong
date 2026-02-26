"use client";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { PawPrint, Heart } from "lucide-react";
import Image from "next/image";

const socialButtons = [
  {
    key: "kakao",
    label: "카카오로 시작하기",
    bg: "#FEE500",
    text: "#000000",
    icon: "/assets/kakao-logo.svg",
    iconAlt: "카카오",
  },
  {
    key: "google",
    label: "Google로 시작하기",
    bg: "#FFFFFF",
    text: "#1A1A1A",
    border: "#E9ECEF",
    icon: "/assets/google-logo.svg",
    iconAlt: "구글",
  },
  {
    key: "apple",
    label: "Apple로 시작하기",
    bg: "#000000",
    text: "#FFFFFF",
    icon: "/assets/apple-logo.svg",
    iconAlt: "애플",
  },
];

export default function Login() {
  const router = useRouter();

  const handleLogin = () => {
    localStorage.setItem("ld_loggedIn", "true");
    router.push("/onboarding");
  };

  return (
    <div className="flex flex-col min-h-dvh bg-white">
      {/* 히어로 영역 */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pt-16 pb-8">
        {/* 배경 일러스트 */}
        <motion.div
          className="relative mb-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* 큰 원 */}
          <div
            className="w-52 h-52 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(145deg, #FFF0E8 0%, #FFE4D4 100%)" }}
          >
            {/* 작은 원 */}
            <div
              className="w-36 h-36 rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #FF6B35 0%, #FB923C 100%)" }}
            >
              <PawPrint size={56} color="white" strokeWidth={1.5} />
            </div>
          </div>

          {/* 플로팅 하트 */}
          <motion.div
            className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart size={18} fill="#FF4757" color="#FF4757" />
          </motion.div>
          <motion.div
            className="absolute -bottom-1 -left-4 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <span className="text-base">🐾</span>
          </motion.div>
        </motion.div>

        {/* 텍스트 */}
        <motion.div
          className="text-center mb-2"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-3">롱동</h1>
          <p className="text-gray-500 text-base leading-relaxed">
            보호소의 작은 친구들을<br />
            <span className="font-semibold" style={{ color: "#FF6B35" }}>AI가 예쁘게 찍어</span> 소개해드려요
          </p>
        </motion.div>

        {/* 특징 배지 3개 */}
        <motion.div
          className="flex gap-2 mt-5 mb-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          {["AI 사진 보정", "보호소 연결", "봉사 보상"].map((badge) => (
            <span
              key={badge}
              className="text-xs font-medium px-3 py-1.5 rounded-full"
              style={{ background: "#FFF0E8", color: "#FF6B35" }}
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>

      {/* 소셜 로그인 버튼 영역 */}
      <motion.div
        className="px-6 pb-10 flex flex-col gap-3"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <p className="text-center text-xs text-gray-400 mb-1">
          소셜 계정으로 간편하게 시작하세요
        </p>
        {socialButtons.map((btn, i) => (
          <motion.button
            key={btn.key}
            className="relative flex items-center justify-center w-full h-[52px] rounded-xl font-semibold text-sm cursor-pointer transition-opacity active:opacity-80"
            style={{
              background: btn.bg,
              color: btn.text,
              border: btn.border ? `1.5px solid ${btn.border}` : "none",
              boxShadow: btn.key === "google" ? "0 1px 4px rgba(0,0,0,0.08)" : undefined,
            }}
            whileTap={{ scale: 0.97 }}
            onClick={handleLogin}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 + i * 0.07 }}
          >
            <div className="absolute left-4">
              <Image
                src={btn.icon}
                alt={btn.iconAlt}
                width={22}
                height={22}
              />
            </div>
            {btn.label}
          </motion.button>
        ))}

        <p className="text-center text-[11px] text-gray-300 mt-1 leading-relaxed">
          시작하면 이용약관 및 개인정보처리방침에 동의한 것으로 간주됩니다
        </p>
      </motion.div>
    </div>
  );
}
