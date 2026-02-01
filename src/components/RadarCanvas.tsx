"use client";

import { useEffect, useRef } from "react";

interface RadarData {
    category: string;
    percentage: number;
}

interface RadarCanvasProps {
    data: RadarData[];
}

/**
 * 📊 [RadarCanvas Component]
 * Recharts(SVG) 대신 HTML5 Canvas를 사용하여 지표 그래프를 그립니다.
 * 캔버스 방식은 픽셀 기반이므로 PDF 저장 시 에러가 적고 렌더링이 안정적입니다.
 */
export default function RadarCanvas({ data }: RadarCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // 고해상도 설정을 위한 디바이스 픽셀 비율 대응
        const dpr = window.devicePixelRatio || 1;
        const width = 400;
        const height = 300;

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);

        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(centerX, centerY) * 0.7; // 전체 크기의 70%를 그래프 영역으로
        const numAxes = data.length;
        const angleStep = (Math.PI * 2) / numAxes;

        // 1. 배경 그리드 (정오각형/육각형 등 다각형 가이드라인) 그리기
        ctx.strokeStyle = "#e2e8f0"; // slate-200
        ctx.lineWidth = 1;

        for (let i = 1; i <= 5; i++) {
            const levelRadius = (radius / 5) * i;
            ctx.beginPath();
            for (let j = 0; j < numAxes; j++) {
                const x = centerX + levelRadius * Math.cos(j * angleStep - Math.PI / 2);
                const y = centerY + levelRadius * Math.sin(j * angleStep - Math.PI / 2);
                if (j === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();
        }

        // 2. 축(Axis) 선 그리기
        ctx.beginPath();
        for (let j = 0; j < numAxes; j++) {
            const x = centerX + radius * Math.cos(j * angleStep - Math.PI / 2);
            const y = centerY + radius * Math.sin(j * angleStep - Math.PI / 2);
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(x, y);
        }
        ctx.stroke();

        // 3. 데이터 영역 (진단 점수) 그리기
        ctx.beginPath();
        ctx.strokeStyle = "#4f46e5"; // indigo-600
        ctx.fillStyle = "rgba(79, 70, 229, 0.3)"; // indigo-600 with opacity
        ctx.lineWidth = 2;

        data.forEach((item, j) => {
            const scoreRadius = (item.percentage / 100) * radius;
            const x = centerX + scoreRadius * Math.cos(j * angleStep - Math.PI / 2);
            const y = centerY + scoreRadius * Math.sin(j * angleStep - Math.PI / 2);

            if (j === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });

        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 4. 카테고리 텍스트 라벨 달기
        ctx.fillStyle = "#64748b"; // slate-500
        ctx.font = "bold 12px 'Malgun Gothic', Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        data.forEach((item, j) => {
            const labelRadius = radius + 25;
            const x = centerX + labelRadius * Math.cos(j * angleStep - Math.PI / 2);
            const y = centerY + labelRadius * Math.sin(j * angleStep - Math.PI / 2);

            ctx.fillText(item.category, x, y);
        });

    }, [data]);

    return (
        <div className="w-full flex justify-center items-center overflow-hidden">
            <canvas
                ref={canvasRef}
                style={{ width: "100%", height: "auto", maxWidth: "400px" }}
            />
        </div>
    );
}
