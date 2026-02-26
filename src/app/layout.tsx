import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";

const pretendard = localFont({
  src: [
    {
      path: "../fonts/PretendardVariable.woff2",
      style: "normal",
    },
  ],
  variable: "--font-pretendard",
  display: "swap",
  fallback: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "롱동 - 유기동물 입양 연결",
  description:
    "보호소 유기동물을 예쁜 사진으로 만나고, 입양까지 연결하는 앱",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${pretendard.variable} ${inter.variable} antialiased`}>
        <div className="mx-auto max-w-[390px] min-h-dvh bg-white relative overflow-hidden">
          {children}
        </div>
      </body>
    </html>
  );
}
