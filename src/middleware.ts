import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const session = request.cookies.get('ecms_session')?.value;

    // Protection logic for /ecms routes
    if (pathname.startsWith('/ecms')) {
        // If already on login page
        if (pathname.startsWith('/ecms/login')) {
            if (session) {
                const decoded = await decrypt(session);
                if (decoded) {
                    // Already logged in, redirect to dashboard
                    return NextResponse.redirect(new URL('/ecms', request.url));
                }
            }
            return NextResponse.next();
        }

        // PROTECTION: If not on login page and no session
        if (!session) {
            return NextResponse.redirect(new URL('/ecms/login', request.url));
        }

        const decoded = await decrypt(session);
        if (!decoded) {
            // Invalid or expired session
            const response = NextResponse.redirect(new URL('/ecms/login', request.url));
            response.cookies.delete('ecms_session');
            return response;
        }
    }

    return NextResponse.next();
}

// Config to run on specific paths
export const config = {
    matcher: ['/ecms/:path*'],
};
