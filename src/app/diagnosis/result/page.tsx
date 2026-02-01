"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnalysisResult } from "@/lib/analysis";
import { Download, Share2, RefreshCw, Home } from "lucide-react";
import Link from "next/link";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import RadarCanvas from "@/components/RadarCanvas";

/**
 * [Static Export 지원을 위한 리팩토링]
 * 
 * 원인: Next.js의 'output: export' 모드에서는 빌드 시점에 모든 동적 경로([id])를 알아야 합니다.
 * 하지만 본 프로젝트의 진단 ID는 사용자 브라우저(localStorage)에서 런타임에 생성되므로 빌드 시점에 예측이 불가능합니다.
 * 
 * 해결책: 가변적인 ID를 경로(Path)가 아닌 쿼리 파라미터(?id=...)로 전달하도록 변경합니다.
 * 쿼리 파라미터 방식은 단일 정적 페이지(/diagnosis/result/index.html)로 빌드되므로 정적 배포가 가능해집니다.
 */
function ResultContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const reportRef = useRef<HTMLDivElement>(null);

    // 쿼리 스트링에서 'id' 추출
    const id = searchParams.get("id");

    useEffect(() => {
        if (!id) {
            alert("유효하지 않은 접근입니다.");
            router.replace("/");
            return;
        }

        // 로컬 스토리지에서 결과 로드
        const resultKey = `result_${id}`;
        const savedResult = localStorage.getItem(resultKey);

        if (!savedResult) {
            alert("결과를 찾을 수 없습니다.");
            router.replace("/");
            return;
        }

        setResult(JSON.parse(savedResult));
    }, [id, router]);

    /**
     * 📌 [PDF 다운로드 로직] 'lab()' 색상 오류 해결 및 고해상도 PDF 생성
     */
    const handleDownloadPDF = async () => {
        // PDF로 변환할 대상(Ref)과 결과 데이터가 있는지 확인합니다.
        if (!reportRef.current || !result) return;

        try {
            // 1. 차트(Recharts)가 완전히 그려지도록 충분한 시간을 줍니다.
            await new Promise(r => setTimeout(r, 1200));

            // 2. html2canvas를 통해 DOM을 캔버스로 변환합니다.
            const canvas = await html2canvas(reportRef.current, {
                scale: 2,               // 출력 선명도를 위해 2배 확대
                useCORS: true,          // 외부 이미지 리소스 허용
                allowTaint: true,       // 크로스 도메인 보안 정책 허용
                backgroundColor: "#ffffff", // PDF 배경색 (기본 하얀색)
                logging: false,         // 콘솔 로그 출력 중단

                // [중요] 클론된 문서(clonedDoc)가 생성될 때 실행되는 콜백 함수입니다.
                // Tailwind CSS v4의 'lab()', 'oklch()' 색상 함수는 html2canvas가 해석하지 못해 에러가 발생하므로,
                // 이를 모두 표준 HEX 색상 코드로 강제 치환해야 합니다.
                onclone: (clonedDoc) => {
                    // (1) 모든 요소를 순회하며 문제가 되는 색상 함수가 있는지 체크하고 인라인 스타일로 덮어씁니다.
                    const elements = clonedDoc.getElementsByTagName('*');
                    for (let i = 0; i < elements.length; i++) {
                        const el = elements[i] as HTMLElement;
                        try {
                            // 브라우저가 계산한 스타일(Computed Style)을 가져옵니다.
                            const style = window.getComputedStyle(el);

                            // 배경색, 글자색, 테두리색 중 lab/oklch가 포함된 경우 표준 HEX로 강제 변경
                            if (style.backgroundColor.includes('lab') || style.backgroundColor.includes('oklch')) {
                                el.style.setProperty('background-color', '#ffffff', 'important');
                            }
                            if (style.color.includes('lab') || style.color.includes('oklch')) {
                                el.style.setProperty('color', '#334155', 'important');
                            }
                            if (style.borderColor.includes('lab') || style.borderColor.includes('oklch')) {
                                el.style.setProperty('border-color', '#e2e8f0', 'important');
                            }
                        } catch (e) {
                            // 특정 요소의 스타일 읽기 실패 시 무시하고 진행
                        }
                    }

                    // (2) 리포트에 사용된 주요 Tailwind 클래스들에 대한 HEX 색상 코드를 스타일 시트로 주입합니다.
                    const styleTag = clonedDoc.createElement('style');
                    styleTag.innerHTML = `
                        /* 배경색 (Backgrounds) */
                        .bg-white { background-color: #ffffff !important; }
                        .bg-slate-50 { background-color: #f8fafc !important; }
                        .bg-slate-100 { background-color: #f1f5f9 !important; }
                        .bg-indigo-50 { background-color: #eef2ff !important; }
                        .bg-indigo-100 { background-color: #e0e7ff !important; }
                        .bg-indigo-600 { background-color: #4f46e5 !important; }
                        .bg-slate-800 { background-color: #1e293b !important; }
                        
                        /* 글자색 (Texts) */
                        .text-slate-900 { color: #0f172a !important; }
                        .text-slate-700 { color: #334155 !important; }
                        .text-slate-500 { color: #64748b !important; }
                        .text-slate-400 { color: #94a3b8 !important; }
                        .text-slate-300 { color: #cbd5e1 !important; }
                        .text-indigo-900 { color: #1e1b4b !important; }
                        .text-indigo-800 { color: #3730a3 !important; }
                        .text-indigo-700 { color: #4338ca !important; }
                        .text-indigo-600 { color: #4f46e5 !important; }
                        .text-indigo-500 { color: #6366f1 !important; }
                        
                        /* 테두리 (Borders) */
                        .border-slate-100 { border-color: #f1f5f9 !important; }
                        .border-slate-200 { border-color: #e2e8f0 !important; }
                        .border-indigo-100 { border-color: #e0e7ff !important; }
                        .border-indigo-500 { border-color: #6366f1 !important; }
                        
                        /* 기타 레이아웃 깨짐 방지 */
                        * { -webkit-print-color-adjust: exact; box-sizing: border-box; font-family: 'Malgun Gothic', sans-serif !important; }
                        svg { overflow: visible !important; }
                    `;
                    clonedDoc.head.appendChild(styleTag);
                }
            });

            // 3. 캔버스를 고해상도 PNG 이미지로 변환합니다.
            const imgData = canvas.toDataURL("image/png", 1.0);

            // 4. jsPDF를 사용하여 A4 사이즈 PDF 문서 생성
            const pdf = new jsPDF("p", "mm", "a4");
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();

            // 이미지 크기를 A4 너비에 맞게 조정
            const imgWidth = pageWidth;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            // 이미지를 PDF 중앙에 배치 (한 페이지를 넘지 않도록 제한)
            pdf.addImage(imgData, "PNG", 0, 0, imgWidth, Math.min(imgHeight, pageHeight));

            // 5. 파일명에서 특수문자를 제거하고 내보내기 수행
            const safeType = result.type.replace(/[^a-z0-9가-힣]/gi, '_');
            pdf.save(`SCK_Design_Diagnosis_Report_${safeType}.pdf`);

        } catch (err) {
            // 콘솔에 상세 에러 로그 기록
            console.error("PDF 생성 중 오류 발생:", err);
            alert("PDF 생성 도중 'lab()' 색상 함수 호환성 문제가 감지되었습니다. 다시 시도해 주세요.");
        }
    };

    if (!result) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 font-bold text-slate-400">
            결과를 불러오는 중...
        </div>
    );


    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8">
            <div className="max-w-4xl mx-auto flex justify-between items-center mb-6 no-print">
                <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition font-medium">
                    <Home className="w-4 h-4" />
                    메인으로
                </Link>
                <div className="flex gap-2">
                    <button
                        onClick={handleDownloadPDF}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm font-bold shadow-sm"
                    >
                        <Download className="w-4 h-4" />
                        PDF 저장
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition text-sm font-bold shadow-sm">
                        <Share2 className="w-4 h-4" />
                        공유하기
                    </button>
                </div>
            </div>

            <div ref={reportRef} className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 p-8 md:p-12 print:shadow-none print:border-none">
                <div className="border-b-2 border-slate-100 pb-8 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-1">SCK Design Diagnosis</div>
                        <h1 className="text-3xl font-black text-slate-900">설계 환경 진단 리포트</h1>
                        <p className="text-slate-500 mt-2">진단 일자: {new Date().toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                        <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Score</div>
                        <div className="text-5xl font-black text-indigo-600">{result.totalScore}<span className="text-2xl text-slate-300">/100</span></div>
                    </div>
                </div>

                <section className="mb-12 bg-indigo-50 rounded-2xl p-8 border border-indigo-100">
                    <h2 className="text-lg font-bold text-indigo-900 mb-2">귀하의 설계 유형은</h2>
                    <div className="text-3xl md:text-4xl font-black text-indigo-700 mb-4">{result.type}</div>
                    <p className="text-lg text-indigo-800 leading-relaxed font-medium">{result.typeDescription}</p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                    <div className="flex flex-col items-center justify-center bg-slate-50 rounded-2xl p-4 border border-slate-100">
                        <h3 className="text-sm font-bold text-slate-500 mb-4 uppercase tracking-wide w-full text-center">5대 역량 지표 분석 (Canvas)</h3>
                        <div className="w-full h-[320px] flex items-center justify-center">
                            {/* SVG가 아닌 Canvas 기반의 차트 컴포넌트를 사용하여 PDF 생성 시의 안정성을 확보합니다. */}
                            <RadarCanvas data={result.categoryScores} />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-lg font-bold text-slate-800 border-l-4 border-indigo-500 pl-3">상세 지표 점수</h3>
                        <div className="space-y-4">
                            {result.categoryScores.map((cat) => (
                                <div key={cat.category}>
                                    <div className="flex justify-between text-sm font-bold text-slate-700 mb-1">
                                        <span>{cat.category}</span>
                                        <span className="text-indigo-600">{cat.percentage}점</span>
                                    </div>
                                    <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-slate-800 rounded-full" style={{ width: `${cat.percentage}%`, opacity: 0.1 + (cat.percentage / 100) }}></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <section className="border-t border-slate-100 pt-10">
                    <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <RefreshCw className="w-6 h-6 text-indigo-600" />
                        맞춤형 개선 가이드
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                        {result.recommendations.map((rec, idx) => (
                            <div key={idx} className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex items-start gap-4">
                                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">{idx + 1}</div>
                                <p className="text-slate-700 font-medium leading-relaxed">{rec}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

// useSearchParams()를 사용하기 위해 Suspense로 감쌉니다.
export default function ResultPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
            <ResultContent />
        </Suspense>
    );
}
