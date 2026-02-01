"use client";

import {
    Users,
    FileCheck,
    MessageSquare,
    ArrowUpRight,
    TrendingUp,
    Clock
} from "lucide-react";

export default function EcmsDashboard() {
    // Mock Statistics
    const stats = [
        { name: "전체 가입 회원", value: "1,284", icon: Users, color: "text-blue-600", bg: "bg-blue-50", change: "+4.2%" },
        { name: "설문 완료건수", value: "856", icon: FileCheck, color: "text-indigo-600", bg: "bg-indigo-50", change: "+12.1%" },
        { name: "미답변 문의", value: "12", icon: MessageSquare, color: "text-amber-600", bg: "bg-amber-50", change: "-2" },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <div key={stat.name} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                        <div>
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.name}</p>
                            <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
                            <div className="flex items-center gap-1 mt-2 text-xs font-semibold">
                                <span className={stat.change.startsWith('+') ? "text-emerald-500" : "text-rose-500"}>
                                    {stat.change}
                                </span>
                                <span className="text-slate-400">vs last month</span>
                            </div>
                        </div>
                        <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                            <stat.icon className="w-8 h-8" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Surveys */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-indigo-600" />
                            최근 설문 참여 현황
                        </h3>
                        <button className="text-xs font-bold text-indigo-600 hover:underline">전체보기</button>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-sm">
                                        김
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-slate-800">사용자 {i}</div>
                                        <div className="text-xs text-slate-500">설계 (Design) | 건축/건설</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-black text-indigo-600">85점</div>
                                    <div className="text-[10px] text-slate-400">10분 전</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Inquiries */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-amber-600" />
                            최근 문의 내역
                        </h3>
                        <button className="text-xs font-bold text-amber-600 hover:underline">전체보기</button>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="px-6 py-5 flex items-start gap-4 hover:bg-slate-50/50 transition-colors">
                                <div className="mt-1">
                                    <div className={`w-2 h-2 rounded-full ${i === 1 ? 'bg-amber-500' : 'bg-slate-200'}`}></div>
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <span className="text-sm font-bold text-slate-800 leading-tight">라이선스 구매 문의 드립니다.</span>
                                        <span className="text-[10px] text-slate-400 whitespace-nowrap ml-4">2시간 전</span>
                                    </div>
                                    <p className="text-xs text-slate-500 line-clamp-1 mb-2">안녕하세요, 혹시 기업용 벌크 구매 시 추가 할인이 가능한지...</p>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-bold text-slate-400 border border-slate-200 px-1.5 py-0.5 rounded">㈜에이비씨설계</span>
                                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${i === 1 ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                            {i === 1 ? '답변대기' : '답변완료'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 bg-slate-50/50 flex justify-center">
                        <button className="text-xs font-bold text-slate-500 flex items-center gap-1 hover:text-slate-800 transition-colors">
                            모든 문의 관리 바로가기
                            <ArrowUpRight className="w-3 h-3" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
