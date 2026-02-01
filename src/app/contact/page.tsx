"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Send, Phone, Mail, MapPin, CheckCircle } from "lucide-react";

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
        }, 1500);
    };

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

            <main className="flex-1 max-w-5xl mx-auto px-4 py-16 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

                    {/* Left Side: Contact Info */}
                    <div className="lg:col-span-2 space-y-10">
                        <div>
                            <h1 className="text-4xl font-black text-slate-900 mb-6">문의하기</h1>
                            <p className="text-slate-600 leading-relaxed">
                                진단 결과에 대한 심층 상담이나 소프트웨어 도입 문의 등 궁금하신 점을 남겨주시면 담당자가 빠른 시일 내에 연락드리겠습니다.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-sm">고객센터</h4>
                                    <p className="text-slate-500 font-medium">02-1234-5678</p>
                                    <p className="text-xs text-slate-400 mt-1">평일 09:00 - 18:00 (주말/공휴일 휴무)</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0">
                                    <Mail className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-sm">이메일 문의</h4>
                                    <p className="text-slate-500 font-medium">support@sckcorp.example.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-5 h-5 text-indigo-600" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 text-sm">오시는 길</h4>
                                    <p className="text-slate-500 font-medium leading-tight">서울특별시 강남구 테헤란로 123<br />SCK 빌딩 15층</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 md:p-10 relative overflow-hidden">
                            {submitted ? (
                                <div className="py-12 text-center animate-fade-in">
                                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-green-500" />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-900 mb-4">문의가 접수되었습니다</h2>
                                    <p className="text-slate-500 mb-8 leading-relaxed">
                                        소중한 문의 감사합니다.<br />
                                        검토 후 담당자가 영업일 기준 48시간 이내에 답변드리겠습니다.
                                    </p>
                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
                                    >
                                        추가 문의하기
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">이름</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="홍길동"
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">연락처</label>
                                            <input
                                                required
                                                type="tel"
                                                placeholder="010-0000-0000"
                                                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">이메일</label>
                                        <input
                                            required
                                            type="email"
                                            placeholder="example@sck.com"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">문의 제목</label>
                                        <input
                                            required
                                            type="text"
                                            placeholder="문의 내용을 요약해 주세요"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">문의 내용</label>
                                        <textarea
                                            required
                                            rows={5}
                                            placeholder="상세 내용을 입력해 주세요"
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium resize-none"
                                        ></textarea>
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            disabled={loading}
                                            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-xl shadow-indigo-100 disabled:opacity-70"
                                        >
                                            {loading ? (
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            ) : (
                                                <>
                                                    문의 보내기
                                                    <Send className="w-4 h-4" />
                                                </>
                                            )}
                                        </button>
                                        <p className="text-center text-xs text-slate-400 mt-4">
                                            제출 시 [개인정보 처리방침]에 동의하는 것으로 간주됩니다.
                                        </p>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-100">
                © 2026 SCK Corp. All rights reserved.
            </footer>
        </div>
    );
}
