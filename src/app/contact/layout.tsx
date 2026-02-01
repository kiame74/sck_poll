import { Metadata } from "next";

export const metadata: Metadata = {
    title: "문의하기",
    description: "SCK 설계 환경 진단 및 솔루션 도입에 관한 궁금한 점을 문의해 주세요. 전문가가 친절히 상담해 드립니다.",
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
