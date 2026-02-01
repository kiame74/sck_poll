"use client";

import { useState } from "react";
import { Search, Filter, MoreVertical, Download } from "lucide-react";

export default function EcmsUsers() {
    const [searchTerm, setSearchTerm] = useState("");

    const mockUsers = [
        { id: "1", name: "홍길동", phone: "010-1234-5678", email: "hong@example.com", job: "설계 (Design)", industry: "건축/건설", joinedAt: "2024-03-20" },
        { id: "2", name: "김철수", phone: "010-9876-5432", email: "kim@example.com", job: "관리/기획", industry: "제조/기계", joinedAt: "2024-03-19" },
        { id: "3", name: "이영희", phone: "010-5555-5555", email: "lee@example.com", job: "현장/시공", industry: "토목/플랜트", joinedAt: "2024-03-18" },
        { id: "4", name: "박지민", phone: "010-4444-4444", email: "park@example.com", job: "설계 (Design)", industry: "전기/전자", joinedAt: "2024-03-17" },
        { id: "5", name: "최유진", phone: "010-3333-3333", email: "choi@example.com", job: "구매/자재", industry: "기타", joinedAt: "2024-03-16" },
    ];

    return (
        <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-500">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="이름, 전화번호 검색..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-sm font-bold hover:bg-slate-100 transition">
                        <Filter className="w-4 h-4" />
                        필터
                    </button>
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition shadow-sm">
                        <Download className="w-4 h-4" />
                        주소록 내보내기
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-w-[800px] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 text-xs font-bold text-slate-500 uppercase tracking-widest border-bottom border-slate-100">
                            <th className="px-6 py-4">회원명</th>
                            <th className="px-6 py-4">연락처</th>
                            <th className="px-6 py-4">직무</th>
                            <th className="px-6 py-4">업종</th>
                            <th className="px-6 py-4">가입일</th>
                            <th className="px-6 py-4 text-center">작업</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {mockUsers.map((user) => (
                            <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-xs font-bold">
                                            {user.name[0]}
                                        </div>
                                        <span className="text-sm font-bold text-slate-800">{user.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{user.phone}</td>
                                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{user.job}</td>
                                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{user.industry}</td>
                                <td className="px-6 py-4 text-sm text-slate-400 font-medium">{user.joinedAt}</td>
                                <td className="px-6 py-4 text-center">
                                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                                        <MoreVertical className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="p-6 bg-slate-50/30 border-t border-slate-50 flex justify-center">
                    <div className="flex gap-2">
                        {[1, 2, 3].map(n => (
                            <button key={n} className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${n === 1 ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-white text-slate-400 hover:bg-slate-100'}`}>
                                {n}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
