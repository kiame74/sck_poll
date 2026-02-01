import Link from "next/link";
import { ArrowLeft, CheckCircle2, Zap, Shield, Globe, Users, Target } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "서비스 소개",
    description: "SCK 설계 환경 진단 서비스가 제공하는 5대 핵심 지표 분석과 비즈니스 가치를 소개합니다.",
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            {/* Nav */}
            <nav className="px-6 py-4 flex items-center justify-between border-b border-white/50 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
                <Link href="/" className="font-bold text-xl text-indigo-700 tracking-tight">SCK poll</Link>
                <Link href="/" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition flex items-center gap-1">
                    <ArrowLeft className="w-4 h-4" />
                    돌아가기
                </Link>
            </nav>

            <main className="flex-1 max-w-5xl mx-auto px-4 py-16 md:py-24">
                {/* Hero */}
                <div className="text-center mb-20 animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wide mb-6">
                        Service Introduction
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                        디지털 전환의 완성,<br />
                        <span className="text-indigo-600">SCK 설계 환경 진단</span>
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        SCK는 기업의 설계 환경을 데이터 기반으로 정밀 분석하여,<br className="hidden md:block" />
                        최적의 업무 효율을 달성할 수 있는 맞춤형 솔루션을 제안합니다.
                    </p>
                </div>

                {/* Key Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
                    <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6">
                            <Zap className="w-6 h-6 text-indigo-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">정밀한 5대 지표 분석</h3>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            단순한 설문지가 아닙니다. 업무 자동화, 전문성, 확장성, 이동성, 협업 등 5가지 핵심 영역을 심층 분석하여 현재의 위치를 정확히 진단합니다.
                        </p>
                        <ul className="space-y-3">
                            {["데이터 기반 정량적 분석", "상세 항목별 점수 산출", "업계 평균 대비 지표 제공"].map(item => (
                                <li key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mb-6">
                            <Target className="w-6 h-6 text-indigo-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-4">맞춤형 개선 가이드</h3>
                        <p className="text-slate-600 leading-relaxed mb-6">
                            진단 결과에 따라 귀사의 상황에 가장 적합한 도구와 프로세스를 제안합니다. 실제 현장에 즉시 적용 가능한 개선 포인트를 짚어드립니다.
                        </p>
                        <ul className="space-y-3">
                            {["전문가용 솔루션 추천", "단계별 개선 로드맵 제안", "우수 사례(Best Practice) 공유"].map(item => (
                                <li key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Why SCK? */}
                <div className="bg-slate-900 rounded-[40px] p-10 md:p-20 text-white overflow-hidden relative">
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="md:col-span-2">
                            <h2 className="text-3xl md:text-4xl font-black mb-6">왜 SCK 진단인가요?</h2>
                            <p className="text-slate-400 text-lg leading-relaxed mb-10">
                                SCK는 수십 년간 축괄해온 설계 소프트웨어 서비스 역량을 바탕으로 국내 유수의 기업들의 디지털 전환을 돕고 있습니다. 우리의 전문성이 곧 귀하의 경쟁력이 됩니다.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="flex gap-4">
                                    <Shield className="w-6 h-6 text-indigo-400 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-bold mb-1">신뢰할 수 있는 전문성</h4>
                                        <p className="text-sm text-slate-500">전문 기술 지원팀의 검증된 로직</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <Globe className="w-6 h-6 text-indigo-400 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-bold mb-1">글로벌 표준 준수</h4>
                                        <p className="text-sm text-slate-500">최신 DX 트렌드가 반영된 문항</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center justify-center">
                            <div className="w-full aspect-square rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-white/10">
                                <Users className="w-24 h-24 text-indigo-400 opacity-50" />
                            </div>
                        </div>
                    </div>
                    {/* Decorative Blob */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] opacity-20 -mr-48 -mt-48"></div>
                </div>

                {/* Call to Action */}
                <div className="mt-32 text-center pb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8">지금 바로 우리 팀의 역량을 확인해 보세요.</h2>
                    <Link
                        href="/login"
                        className="inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all bg-indigo-600 rounded-full hover:bg-indigo-700 shadow-xl shadow-indigo-100 hover:shadow-indigo-200"
                    >
                        무료 진단 시작하기
                    </Link>
                </div>
            </main>

            <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-100">
                © 2026 SCK Corp. All rights reserved.
            </footer>
        </div>
    );
}
