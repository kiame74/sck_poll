import { BASIC_QUESTIONS, ADVANCED_QUESTIONS, Question } from "./survey-data";

export const CATEGORIES = [
    "업무 자동화",
    "설계 전문성",
    "확장성",
    "이동성",
    "협업"
];

export type AnalysisResult = {
    totalScore: number;
    categoryScores: { category: string; score: number; maxScore: number; percentage: number }[];
    type: string;
    typeDescription: string;
    recommendations: string[];
};

export function analyzeSurvey(
    answers: Record<number, number>,
    isDesign: boolean
): AnalysisResult {
    let allQuestions = [...BASIC_QUESTIONS];
    if (isDesign) {
        allQuestions = [...allQuestions, ...ADVANCED_QUESTIONS];
    }

    // Initialize scores
    const scoreMap: Record<string, { current: number; max: number }> = {};
    CATEGORIES.forEach(cat => {
        scoreMap[cat] = { current: 0, max: 0 };
    });

    // Calculate scores
    allQuestions.forEach(q => {
        const answer = answers[q.id] || 0;
        // Map basic questions to categories roughly if categories in data match constants
        // In our data, category names match. 
        // Note: "IST 전문" is not in the top 5 categories directly, 
        // unless we map it to "설계 전문성" or treat it separately.
        // For this logic, let's map "IST 전문" to "설계 전문성" for simplicity, or add it to total.

        let category = q.category;
        if (category === "IST 전문") category = "설계 전문성"; // Merge into Expertise for simplicity in 5-axis chart

        if (scoreMap[category]) {
            scoreMap[category].current += answer;
            scoreMap[category].max += 5; // Max score per question is 5
        }
    });

    // Process Results
    const categoryScores = CATEGORIES.map(cat => {
        const { current, max } = scoreMap[cat];
        const percentage = max > 0 ? Math.round((current / max) * 100) : 0;
        return {
            category: cat,
            score: current,
            maxScore: max,
            percentage
        };
    });

    const totalScore = Math.round(
        categoryScores.reduce((acc, curr) => acc + curr.percentage, 0) / CATEGORIES.length
    );

    // Determine Type (Persona) based on highest score
    const sortedStats = [...categoryScores].sort((a, b) => b.percentage - a.percentage);
    const bestCategory = sortedStats[0];

    let type = "유형 미정";
    let typeDescription = "설문 데이터가 충분하지 않습니다.";
    let recommendations: string[] = [];

    if (bestCategory) {
        switch (bestCategory.category) {
            case "업무 자동화":
                type = "디지털 가속형 (Digital Accelerator)";
                typeDescription = "반복 업무를 효율적으로 줄이고 설계 본질에 집중할 준비가 된 유형입니다.";
                recommendations = ["API 기반 자동화 도구 도입", "설계 라이브러리 표준화 고도화"];
                break;
            case "설계 전문성":
                type = "마스터 크래프터 (Master Crafter)";
                typeDescription = "높은 설계 품질과 기술력을 추구하며, 디테일에 강한 전문가 유형입니다.";
                recommendations = ["고급 3D 모델링 교육 심화", "IST 심화 기능 활용 확대"];
                break;
            case "확장성":
                type = "퓨처 커넥터 (Future Connector)";
                typeDescription = "데이터의 연결과 전사적 활용에 강점이 있는 확장 지향형입니다.";
                recommendations = ["클라우드 데이터 플랫폼 구축", "타 부서 연계 프로세스 정립"];
                break;
            case "이동성":
                type = "현장 밀착형 (Field Commander)";
                typeDescription = "현장과 사무실의 경계 없이 언제 어디서나 데이터를 활용하는 유형입니다.";
                recommendations = ["모바일 뷰어 및 편집 툴 도입", "클라우드 기반 협업 환경 조성"];
                break;
            case "협업":
                type = "시너지 메이커 (Synergy Maker)";
                typeDescription = "팀워크와 소통을 중시하며, 원활한 데이터 흐름을 만드는 협업가입니다.";
                recommendations = ["버전 관리 시스템(PDM) 도입", "실시간 공동 작업 플랫폼 활용"];
                break;
        }
    }

    return {
        totalScore,
        categoryScores,
        type,
        typeDescription,
        recommendations
    };
}
