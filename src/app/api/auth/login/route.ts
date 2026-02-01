import { NextRequest, NextResponse } from "next/server";
import { encrypt } from "@/lib/auth";

export async function POST(request: NextRequest) {
    try {
        const { username, password } = await request.json();

        // In a real app, you would check this against your Prisma DB
        // const user = await prisma.admin.findUnique({ where: { username } });
        // if (user && await bcrypt.compare(password, user.password)) { ... }

        if (username === "admin" && password === "sck1234!") {
            const expires = new Date(Date.now() + 4 * 60 * 60 * 1000); // 4 hours
            const sessionData = {
                id: "admin-01",
                name: "관리자",
                role: "SUPER_ADMIN",
                expires
            };

            const session = await encrypt(sessionData);

            const response = NextResponse.json({
                success: true,
                user: { name: "관리자", role: "SUPER_ADMIN" }
            });

            // Set HttpOnly Cookie
            response.cookies.set("ecms_session", session, {
                expires,
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
            });

            return response;
        }

        return NextResponse.json(
            { success: false, message: "아이디 또는 비밀번호가 일치하지 않습니다." },
            { status: 401 }
        );
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json(
            { success: false, message: "로그인 처리 중 서버 오류가 발생했습니다." },
            { status: 500 }
        );
    }
}
