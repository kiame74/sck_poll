"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeSurvey, AnalysisResult } from "@/lib/analysis";
import { Loader2 } from "lucide-react";

export default function LoadingPage() {
    const router = useRouter();
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // 1. Load data
        const answersStr = localStorage.getItem("diagnosis_answers");
        const infoStr = localStorage.getItem("diagnosis_info");

        if (!answersStr || !infoStr) {
            alert("데이터가 없습니다. 처음부터 다시 시작해주세요.");
            router.replace("/");
            return;
        }

        const answers = JSON.parse(answersStr);
        const info = JSON.parse(infoStr);

        // 2. Simulate analysis progress
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);

                    // 3. Perform Analysis
                    const result = analyzeSurvey(answers, info.isDesign);

                    // 4. Save Result (Mock ID creation)
                    const resultId = "res_" + Date.now();
                    localStorage.setItem(`result_${resultId}`, JSON.stringify(result));

                    // 5. Build Report
                    setTimeout(() => {
                        // [Static Export 대응] 동적 경로(/result/[id]) 대신 쿼리 파라미터(/result?id=...) 사용
                        router.replace(`/diagnosis/result?id=${resultId}`);
                    }, 500);

                    return 100;
                }
                return prev + 2; // Speed of progress
            });
        }, 50); // 50ms * 50 steps = ~2.5 sec total

        return () => clearInterval(interval);
    }, [router]);

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8">
            <div className="w-full max-w-sm text-center">
                <div className="relative w-24 h-24 mx-auto mb-8">
                    <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                    <Loader2 className="absolute inset-0 w-full h-full p-6 text-indigo-600 animate-pulse" />
                </div>

                <h2 className="text-2xl font-bold text-slate-800 mb-2">진단 분석 중입니다</h2>
                <p className="text-slate-500 mb-8">
                    귀하의 응답을 바탕으로<br />
                    설계 역량을 분석하고 있습니다.
                </p>

                {/* Progress Bar */}
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-indigo-600 transition-all duration-100 ease-out"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <div className="text-right mt-2 text-xs font-bold text-indigo-600">
                    {progress}%
                </div>
            </div>
        </div>
    );
}
