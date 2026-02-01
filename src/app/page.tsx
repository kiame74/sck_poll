import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle, ShieldCheck } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "SCK poll - 똑똑한 설계 환경 진단의 시작",
  description: "국내 최고의 전문가들이 제안하는 설계 환경 진단 도구. 5분 투자로 귀사의 업무 효율을 극대화할 최적의 솔루션을 발견하세요.",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-white/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="font-bold text-xl text-indigo-700 tracking-tight">SCK poll</div>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
          <Link href="/about" className="hover:text-indigo-600 transition">서비스 소개</Link>
          <Link href="/contact" className="hover:text-indigo-600 transition">문의하기</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center max-w-5xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wide mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
          SCK Design Diagnosis
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6 animate-fade-in-up delay-100">
          당신의 <span className="text-indigo-600">설계 환경</span>을<br />
          스마트하게 진단하세요.
        </h1>

        <p className="text-lg text-slate-600 max-w-2xl mb-12 animate-fade-in-up delay-200">
          간단한 설문을 통해 업무 자동화, 설계 전문성, 확장성 등<br className="hidden md:block" />
          5가지 핵심 지표를 분석하고 맞춤형 리포트를 제공해 드립니다.
        </p>

        <Link
          href="/login"
          className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 rounded-full hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-0.5 animate-fade-in-up delay-300 ring-offset-2 focus:ring-2 ring-indigo-500"
        >
          진단 시작하기
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full animate-fade-in-up delay-500">
          <FeatureCard
            icon={<BarChart3 className="w-6 h-6 text-indigo-600" />}
            title="5대 지표 분석"
            desc="업무 자동화, 전문성 등 핵심 역량을 수치화하여 보여줍니다."
          />
          <FeatureCard
            icon={<ShieldCheck className="w-6 h-6 text-indigo-600" />}
            title="맞춤형 리포트"
            desc="진단 결과에 따라 귀사에 최적화된 솔루션을 제안합니다."
          />
          <FeatureCard
            icon={<CheckCircle className="w-6 h-6 text-indigo-600" />}
            title="간편한 사용"
            desc="별도 가입 절차 없이 이름과 연락처만으로 즉시 시작 가능합니다."
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm">
        © 2026 SCK Corp. All rights reserved.
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-sm hover:shadow-md transition-all text-left">
      <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}
