"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Briefcase, Building2 } from "lucide-react";
import { INDUSTRIES, JOBS } from "@/lib/survey-data";

export default function IntroPage() {
    const router = useRouter();
    const [industry, setIndustry] = useState("");
    const [job, setJob] = useState("");

    const handleStart = () => {
        if (!industry || !job) return;

        // Save to local storage for demo purposes (in real app, use Context or API)
        // Determining if advanced questions are needed
        const isDesign = job.includes("설계");
        localStorage.setItem("diagnosis_info", JSON.stringify({ industry, job, isDesign }));

        router.push("/diagnosis/survey");
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">

                {/* Left Side: Visual */}
                <div className="bg-indigo-600 p-8 md:w-1/3 flex flex-col justify-between text-white">
                    <div>
                        <h2 className="text-2xl font-bold mb-4">기본 정보</h2>
                        <p className="text-indigo-100 text-sm leading-relaxed">
                            맞춤형 진단을 위해<br />
                            귀하의 업종과 직무를<br />
                            선택해 주세요.
                        </p>
                    </div>
                    <div className="mt-8 text-indigo-200 text-xs">
                        * 선택하신 정보에 따라<br />
                        설문 문항이 달라질 수 있습니다.
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="p-8 md:w-2/3">
                    <div className="space-y-8">
                        {/* Industry Selection */}
                        <div>
                            <label className="block text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-indigo-600" />
                                업종을 선택해주세요
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                {INDUSTRIES.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => setIndustry(item)}
                                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-all text-left border ${industry === item
                                                ? "bg-indigo-50 border-indigo-500 text-indigo-700 ring-1 ring-indigo-500"
                                                : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-slate-50"
                                            }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Job Selection */}
                        <div>
                            <label className="block text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                                <Briefcase className="w-4 h-4 text-indigo-600" />
                                직무를 선택해주세요
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                {JOBS.map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => setJob(item)}
                                        className={`px-4 py-3 rounded-xl text-sm font-medium transition-all text-left border ${job === item
                                                ? "bg-indigo-50 border-indigo-500 text-indigo-700 ring-1 ring-indigo-500"
                                                : "bg-white border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-slate-50"
                                            }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 flex justify-end">
                        <button
                            onClick={handleStart}
                            disabled={!industry || !job}
                            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg shadow-indigo-200"
                        >
                            설문 시작
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
