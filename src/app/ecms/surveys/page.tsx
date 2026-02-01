"use client";

import { FileText, Eye, Calendar, User, BarChart3 } from "lucide-react";
import { useState } from "react";
import SurveyDetailSheet from "@/components/ecms/SurveyDetailSheet";

export default function EcmsSurveys() {
    const [selectedSurvey, setSelectedSurvey] = useState<any>(null);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    const handleViewDetail = (survey: any) => {
        setSelectedSurvey(survey);
        setIsSheetOpen(true);
    };

    const mockSurveys = [
        { id: "S-105", userName: "김철수", type: "표준 설계 입문형", score: 42, date: "2024-03-20 14:22", status: "완료" },
        { id: "S-104", userName: "홍길동", type: "지능형 자동화 마스터", score: 95, date: "2024-03-20 11:05", status: "완료" },
        { id: "S-103", userName: "박지민", type: "디지털 전환 과도기형", score: 68, date: "2024-03-19 17:40", status: "완료" },
        { id: "S-102", userName: "이영희", type: "표준 설계 입문형", score: 35, date: "2024-03-19 10:15", status: "완료" },
        { id: "S-101", userName: "최유진", type: "협업 최적화 숙련형", score: 78, date: "2024-03-18 15:30", status: "완료" },
    ];

    return (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
            {/* Survey Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "금일 참여", value: "24건", icon: Calendar, color: "text-blue-600" },
                    { label: "평균 점수", value: "72.5점", icon: BarChart3, color: "text-indigo-600" },
                    { label: "최고 점수", value: "98점", icon: FileText, color: "text-emerald-600" },
                    { label: "누적 데이터", value: "1,420개", icon: User, color: "text-slate-600" },
                ].map((item) => (
                    <div key={item.label} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-slate-50 ${item.color}`}>
                            <item.icon className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.label}</p>
                            <p className="text-lg font-black text-slate-800">{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* List */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-w-[800px] overflow-x-auto">
                <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-white sticky left-0">
                    <h3 className="font-extrabold text-slate-800">전체 설문 참여 로그</h3>
                    <div className="flex gap-2 text-xs font-bold text-slate-400">
                        <span className="flex items-center gap-1"><div className="w-2 h-2 bg-emerald-500 rounded-full"></div> 완료</span>
                        <span className="flex items-center gap-1"><div className="w-2 h-2 bg-amber-500 rounded-full"></div> 진행중</span>
                    </div>
                </div>

                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 text-[11px] font-bold text-slate-500 uppercase tracking-widest border-bottom border-slate-100">
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">참여자</th>
                            <th className="px-6 py-4">진단 유형</th>
                            <th className="px-6 py-4">종합 점수</th>
                            <th className="px-6 py-4">일시</th>
                            <th className="px-6 py-4 text-center">리포트</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {mockSurveys.map((survey) => (
                            <tr key={survey.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4 text-xs font-bold text-slate-400">{survey.id}</td>
                                <td className="px-6 py-4">
                                    <span className="text-sm font-bold text-slate-800">{survey.userName}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-md">
                                        {survey.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${survey.score > 70 ? 'bg-indigo-500' : 'bg-slate-400'}`}
                                                style={{ width: `${survey.score}%` }}
                                            ></div>
                                        </div>
                                        <span className={`text-sm font-black ${survey.score > 70 ? 'text-indigo-600' : 'text-slate-600'}`}>
                                            {survey.score}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-xs text-slate-400 font-medium">{survey.date}</td>
                                <td className="px-6 py-4 text-center">
                                    <button
                                        onClick={() => handleViewDetail(survey)}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all"
                                    >
                                        <Eye className="w-3.5 h-3.5" />
                                        보기
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="p-8 text-center bg-slate-50/20">
                    <button className="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors">더 많은 데이터 불러오기</button>
                </div>
            </div>

            <SurveyDetailSheet
                isOpen={isSheetOpen}
                onClose={() => setIsSheetOpen(false)}
                surveyData={selectedSurvey}
            />
        </div>
    );
}
