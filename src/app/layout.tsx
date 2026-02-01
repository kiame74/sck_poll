import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SCK 설계 환경 진단 서비스",
    template: "%s | SCK poll"
  },
  description: "국내 유일의 데이터 기반 설계 환경 정밀 진단 솔루션. 귀사의 설계 역량과 DX 수준을 5대 지표로 확인하세요.",
  keywords: ["SCK", "설계진단", "CAD 진단", "디지털 전환", "설계 업무 효율", "엔지니어링 DX"],
  openGraph: {
    title: "SCK 설계 환경 진단 서비스",
    description: "데이터 기반으로 설계 환경의 현재를 진단하고 미래를 설계하세요.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
