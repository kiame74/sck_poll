"use client";

import { X, Calendar, User, FileText, CheckCircle2, Download } from "lucide-react";
import RadarCanvas from "@/components/RadarCanvas";
import { BASIC_QUESTIONS, ADVANCED_QUESTIONS } from "@/lib/survey-data";

interface SurveyDetailSheetProps {
    isOpen: boolean;
    onClose: () => void;
    surveyData: {
        id: string;
        userName: string;
        type: string;
        score: number;
        date: string;
        status: string;
        // In a real scenario, this would include raw answers
        answers?: Record<number, number>;
    } | null;
}

export default function SurveyDetailSheet({ isOpen, onClose, surveyData }: SurveyDetailSheetProps) {
    if (!isOpen || !surveyData) return null;

    // Combined questions for lookup
    const allQuestions = [...BASIC_QUESTIONS, ...ADVANCED_QUESTIONS];

    // Mock answers if not provided (for demonstration in current state)
    const displayAnswers = surveyData.answers || {
        1: 4, 2: 5, 3: 3, 4: 5, 5: 4, 6: 4, 7: 3, 8: 4, 9: 5, 10: 2, 11: 3, 12: 4, 13: 5, 14: 4, 15: 5
    };

    // Category scores for radar (Mocking based on total score for visuals)
    const radarData = [
        { category: "업무 자동화", percentage: Math.min(100, surveyData.score + 10) },
        { category: "설계 전문성", percentage: surveyData.score },
        { category: "확장성", percentage: Math.max(0, surveyData.score - 5) },
        { category: "이동성", percentage: Math.max(0, surveyData.score - 15) },
        { category: "협업", percentage: Math.min(100, surveyData.score + 5) },
    ];

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[100] transition-opacity animate-in fade-in duration-300"
                onClick={onClose}
            />

            {/* Sheet */}
            <div className="fixed right-0 top-0 h-full w-full max-w-xl bg-white shadow-2xl z-[101] flex flex-col animate-in slide-in-from-right duration-500 ease-out">
                {/* Header */}
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full">{surveyData.id}</span>
                            <span className="text-xs font-bold text-slate-400">{surveyData.date}</span>
                        </div>
                        <h2 className="text-xl font-black text-slate-800">{surveyData.userName} 님의 진단 상세</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    {/* Summary Card */}
                    <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">진단 유형</p>
                                <p className="text-lg font-black text-indigo-700">{surveyData.type}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">종합 점수</p>
                                <p className="text-3xl font-black text-slate-800">{surveyData.score}<span className="text-sm text-slate-300">/100</span></p>
                            </div>
                        </div>

                        <div className="w-full bg-white rounded-2xl p-4 border border-slate-200/50">
                            <RadarCanvas data={radarData} />
                        </div>
                    </div>

                    {/* Answer Log */}
                    <div className="space-y-4">
                        <h3 className="font-extrabold text-slate-800 flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-indigo-500" />
                            전체 문항 응답 로그
                        </h3>

                        <div className="space-y-3">
                            {allQuestions.map((q) => (
                                <div key={q.id} className="p-4 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/10 transition-all group">
                                    <div className="flex justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1.5">
                                                <span className="text-[10px] font-black text-slate-300">Q{q.id}</span>
                                                <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded uppercase tracking-tighter">
                                                    {q.category}
                                                </span>
                                            </div>
                                            <p className="text-sm font-semibold text-slate-700 leading-snug">{q.question}</p>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <div className="text-lg font-black text-slate-800">
                                                {displayAnswers[q.id] || "-"}<span className="text-[10px] text-slate-300 ml-0.5">/5</span>
                                            </div>
                                            <div className="flex gap-0.5 mt-1">
                                                {[1, 2, 3, 4, 5].map((s) => (
                                                    <div
                                                        key={s}
                                                        className={`w-2.5 h-1 rounded-full ${s <= (displayAnswers[q.id] || 0) ? 'bg-indigo-500' : 'bg-slate-100'}`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                        <Download className="w-4 h-4" />
                        리포트 PDF 생성
                    </button>
                    <button
                        onClick={onClose}
                        className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-100 transition-all"
                    >
                        닫기
                    </button>
                </div>
            </div>
        </>
    );
}
