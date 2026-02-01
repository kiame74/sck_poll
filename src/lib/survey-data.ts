export type Question = {
    id: number;
    category: string;
    question: string;
    type: "rating" | "boolean"; // 5-point rating or Yes/No
    isAdvanced?: boolean; // For IST questions
};

export const BASIC_QUESTIONS: Question[] = [
    // 1. 업무 자동화 (Automation)
    { id: 1, category: "업무 자동화", question: "단순 반복적인 설계 작업을 자동화하여 수행하고 계십니까?", type: "rating" },
    { id: 2, category: "업무 자동화", question: "자주 사용하는 라이브러리나 블록을 체계적으로 관리하고 있습니까?", type: "rating" },
    { id: 3, category: "업무 자동화", question: "설계 변경 사항이 발생했을 때 도면 수정이 자동으로 반영됩니까?", type: "rating" },

    // 2. 설계 전문성 (Expertise)
    { id: 4, category: "설계 전문성", question: "3D 모델링 도구를 적극적으로 활용하여 설계를 진행합니까?", type: "rating" },
    { id: 5, category: "설계 전문성", question: "복잡한 형상의 설계를 정확하게 구현할 수 있는 툴을 사용합니까?", type: "rating" },
    { id: 6, category: "설계 전문성", question: "설계 데이터의 정합성을 검증하는 프로세스가 있습니까?", type: "rating" },

    // 3. 확장성 (Scalability)
    { id: 7, category: "확장성", question: "타 부서(해석, 제조 등)와 데이터를 원활하게 공유하고 있습니까?", type: "rating" },
    { id: 8, category: "확장성", question: "대용량 어셈블리 데이터를 문제없이 다룰 수 있습니까?", type: "rating" },
    { id: 9, category: "확장성", question: "클라우드 기반의 협업 환경을 구축하거나 활용할 계획이 있습니까?", type: "rating" },

    // 4. 이동성 및 현장활용 (Mobility)
    { id: 10, category: "이동성", question: "현장이나 외부에서 도면 데이터를 모바일로 확인할 수 있습니까?", type: "rating" },
    { id: 11, category: "이동성", question: "현장 이슈를 실시간으로 설계실과 공유하는 시스템이 있습니까?", type: "rating" },
    { id: 12, category: "이동성", question: "다양한 디바이스(태블릿, 노트북 등)에서 작업이 가능합니까?", type: "rating" },

    // 5. 협업 및 데이터 호환성 (Collaboration)
    { id: 13, category: "협업", question: "파트너사나 고객사와 데이터 포맷 호환 문제로 어려움을 겪은 적이 없습니까?", type: "rating" },
    { id: 14, category: "협업", question: "설계 이력(Version) 관리가 체계적으로 이루어지고 있습니까?", type: "rating" },
    { id: 15, category: "협업", question: "팀원 간의 동시 설계 작업이 가능하거나 효율적입니까?", type: "rating" },
];

export const ADVANCED_QUESTIONS: Question[] = [
    // IST 전문 문항 (Job == 'Design' only)
    { id: 16, category: "IST 전문", question: "[심화] 지능형 툴셋(Intelligent Toolsets) 기능을 활용하고 있습니까?", type: "rating", isAdvanced: true },
    { id: 17, category: "IST 전문", question: "[심화] 산업군별 특화된 라이브러리(기계, 건축, 전기 등)를 적극 사용합니까?", type: "rating", isAdvanced: true },
    { id: 18, category: "IST 전문", question: "[심화] 래스터(Raster) 이미지를 벡터(Vector)로 변환하는 기능을 사용합니까?", type: "rating", isAdvanced: true },
    { id: 19, category: "IST 전문", question: "[심화] 모바일 앱이나 웹을 통해 도면을 편집하고 저장합니까?", type: "rating", isAdvanced: true },
    { id: 20, category: "IST 전문", question: "[심화] CAD 표준 준수 여부를 자동으로 검사합니까?", type: "rating", isAdvanced: true },
];

export const INDUSTRIES = [
    "건축/건설", "제조/기계", "토목/플랜트", "전기/전자", "기타"
];

export const JOBS = [
    "설계 (Design)", "관리/기획", "현장/시공", "구매/자재", "기타"
];
