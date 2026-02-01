"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    FileText,
    MessageSquare,
    LogOut,
    Menu,
    X,
    Settings,
    Loader2
} from "lucide-react";
import { useState, useEffect } from "react";

const MENU_ITEMS = [
    { name: "대시보드", href: "/ecms", icon: LayoutDashboard },
    { name: "회원 관리", href: "/ecms/users", icon: Users },
    { name: "설문 참여 현황", href: "/ecms/surveys", icon: FileText },
    { name: "문의 내역 관리", href: "/ecms/inquiries", icon: MessageSquare },
];

export default function EcmsLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    // 🚩 [관리자 인증 체크] - Now handled by Middleware
    useEffect(() => {
        setIsCheckingAuth(false);
    }, []);

    // [로그아웃 처리]
    const handleLogout = async (e: React.MouseEvent) => {
        e.preventDefault();
        if (confirm("로그아웃 하시겠습니까?")) {
            await fetch("/api/auth/logout", { method: "POST" });
            router.replace("/ecms/login");
        }
    };

    // [중요] 로그인 페이지 여부를 판단하는 변수 (렌더링 시점에 바로 활용)
    const isLoginPage = pathname?.startsWith("/ecms/login");

    // 인증 확인 중일 때는 로딩 스피너를 보여줍니다.
    // 단, 로그인 페이지(/ecms/login)에 접근할 때는 이 스피너를 절대 보여주지 않도록 조건을 강화했습니다.
    if (isCheckingAuth && !isLoginPage) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                <p className="text-slate-400 font-bold tracking-widest text-xs uppercase">Authenticating ECMS Session...</p>
            </div>
        );
    }

    // 로그인 페이지는 사이드바가 없는 독립적인 디자인을 사용합니다.
    if (isLoginPage) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-300 md:relative md:translate-x-0
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            `}>
                <div className="h-full flex flex-col">
                    {/* Logo Area */}
                    <div className="p-6 border-b border-slate-800">
                        <Link href="/ecms" className="flex items-center gap-3 text-white">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold">E</div>
                            <span className="text-xl font-bold tracking-tight">ECMS Admin</span>
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-1">
                        {MENU_ITEMS.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`
                                        flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                                        ${isActive
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20"
                                            : "hover:bg-slate-800 hover:text-white"}
                                    `}
                                    onClick={() => setSidebarOpen(false)}
                                >
                                    <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-400"}`} />
                                    <span className="font-medium">{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Bottom Utility */}
                    <div className="p-4 border-t border-slate-800">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors text-left"
                        >
                            <LogOut className="w-5 h-5 text-slate-400" />
                            <span className="font-medium text-sm">관리자 종료</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            className="p-2 -ml-2 text-slate-500 md:hidden"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <h2 className="text-lg font-bold text-slate-800">
                            {MENU_ITEMS.find(item => item.href === pathname)?.name || "Dashboard"}
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Administrator</div>
                            <div className="text-sm font-semibold text-slate-700">관리자님 환영합니다</div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200">
                            <Settings className="w-5 h-5" />
                        </div>
                    </div>
                </header>

                {/* Page Content Area */}
                <div className="p-6 md:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
