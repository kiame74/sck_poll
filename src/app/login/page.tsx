"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, ChevronRight, Loader2, Smartphone, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const [step, setStep] = useState<"INPUT" | "VERIFY">("INPUT");
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({ name: "", phone: "" });
    const [authCode, setAuthCode] = useState("");

    const handleRequestCode = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.phone) return;

        setLoading(true);
        // Mock API call
        setTimeout(() => {
            setLoading(false);
            setStep("VERIFY");
        }, 1000);
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        if (authCode.length < 4) return;

        setLoading(true);
        // Mock API verify
        setTimeout(() => {
            setLoading(false);
            // Navigate to diagnosis
            router.push("/diagnosis/intro");
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
            <Link href="/" className="absolute top-6 left-6 text-slate-500 hover:text-slate-800 flex items-center gap-2 text-sm font-medium transition">
                <ArrowLeft className="w-4 h-4" />
                메인으로 돌아가기
            </Link>

            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                <div className="bg-indigo-600 p-6 text-center">
                    <h1 className="text-2xl font-bold text-white mb-2">본인 확인</h1>
                    <p className="text-indigo-100 text-sm">
                        정확한 진단 결과 제공을 위해 본인 확인이 필요합니다.
                    </p>
                </div>

                <div className="p-8">
                    <AnimatePresence mode="wait">
                        {step === "INPUT" ? (
                            <motion.form
                                key="input-step"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                onSubmit={handleRequestCode}
                                className="space-y-6"
                            >
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">성명</label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="홍길동"
                                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">휴대전화 번호</label>
                                        <div className="relative">
                                            <Smartphone className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                placeholder="010-1234-5678"
                                                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading || !formData.name || !formData.phone}
                                    className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-200"
                                >
                                    {loading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            인증번호 받기
                                            <ChevronRight className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </motion.form>
                        ) : (
                            <motion.form
                                key="verify-step"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                onSubmit={handleVerify}
                                className="space-y-6"
                            >
                                <div className="text-center mb-6">
                                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Smartphone className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-bold text-slate-800">인증번호 입력</h3>
                                    <p className="text-sm text-slate-500 mt-1">
                                        {formData.phone} 으로 전송된<br />4자리 인증번호를 입력해주세요.
                                    </p>
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        maxLength={4}
                                        value={authCode}
                                        onChange={(e) => setAuthCode(e.target.value.replace(/[^0-9]/g, ""))}
                                        placeholder="1234"
                                        className="w-full text-center text-3xl font-bold tracking-widest py-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
                                        autoFocus
                                    />
                                    <div className="text-center mt-2">
                                        <button type="button" onClick={() => setStep("INPUT")} className="text-xs text-slate-400 hover:text-indigo-600 underline">
                                            번호 다시 입력하기
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading || authCode.length < 4}
                                    className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-200"
                                >
                                    {loading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            인증 완료
                                            <Check className="w-5 h-5" />
                                        </>
                                    )}
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
