"use client";

import { useState } from "react";
import { MessageSquare, Clock, CheckCircle2, User, Phone, Mail, ChevronRight } from "lucide-react";

export default function EcmsInquiries() {
    const [filter, setFilter] = useState<"ALL" | "PENDING" | "COMPLETED">("ALL");

    const mockInquiries = [
        { id: 1, name: "강동원", company: "미래설계", phone: "010-8888-7777", email: "kang@mirae.com", content: "Autodesk 지능형 툴셋 도입 관련 견적 문의 드립니다.", status: "PENDING", date: "2024-03-20 16:45" },
        { id: 2, name: "신민아", company: "아트빌드", phone: "010-2222-3333", email: "shin@art.com", content: "협업용 클라우드 솔루션 데모 요청합니다.", status: "COMPLETED", date: "2024-03-19 14:10" },
        { id: 3, name: "조정석", company: "제일건축", phone: "010-4444-1111", email: "cho@jeil.com", content: "대용량 어셈블리 처리 성능 개선 컨설팅 문의.", status: "PENDING", date: "2024-03-19 09:30" },
    ];

    const filtered = mockInquiries.filter(item => filter === "ALL" || item.status === filter);

    return (
        <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in duration-500">
            {/* Filter Tabs */}
            <div className="flex p-1.5 bg-slate-100 rounded-2xl w-fit">
                {["ALL", "PENDING", "COMPLETED"].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f as any)}
                        className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${filter === f
                                ? "bg-white text-indigo-600 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                            }`}
                    >
                        {f === "ALL" ? "전체보기" : f === "PENDING" ? "답변대기" : "답변완료"}
                    </button>
                ))}
            </div>

            {/* Inquiry List */}
            <div className="grid grid-cols-1 gap-4">
                {filtered.map((item) => (
                    <div key={item.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:border-indigo-200 transition-colors group">
                        <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                            {/* Left: Info */}
                            <div className="md:w-1/3 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-50 pb-6 md:pb-0 md:pr-8">
                                <div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className={`px-2.5 py-1 rounded-full text-[10px] font-black ${item.status === "PENDING" ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                                            }`}>
                                            {item.status === "PENDING" ? "답변대기" : "답변완료"}
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-400">{item.date}</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-800 mb-1">{item.name}</h4>
                                    <p className="text-sm font-semibold text-slate-400 mb-6">{item.company || "소속 정보 없음"}</p>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                        <Phone className="w-3 h-3" />
                                        {item.phone}
                                    </div>
                                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                        <Mail className="w-3 h-3" />
                                        {item.email}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Content */}
                            <div className="md:w-2/3 flex flex-col justify-between pt-0 md:pl-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <MessageSquare className="w-4 h-4 text-indigo-600" />
                                        <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Inquiry Content</span>
                                    </div>
                                    <p className="text-sm md:text-base font-medium text-slate-700 leading-relaxed bg-slate-50/50 p-4 rounded-2xl border border-slate-50">
                                        {item.content}
                                    </p>
                                </div>

                                <div className="mt-6 flex justify-end gap-2 text-xs font-bold">
                                    <button className="px-4 py-2 text-slate-400 hover:text-rose-500 transition-colors">삭제</button>
                                    <button className="px-6 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition flex items-center gap-2 shadow-lg shadow-slate-200">
                                        상세보기 및 답변하기
                                        <ChevronRight className="w-4 h-4 text-slate-400" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {filtered.length === 0 && (
                    <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                        <CheckCircle2 className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                        <p className="text-slate-400 font-bold">문의 내역이 없습니다.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
