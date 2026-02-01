"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { BASIC_QUESTIONS, ADVANCED_QUESTIONS, Question } from "@/lib/survey-data";

export default function SurveyPage() {
    const router = useRouter();
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [loading, setLoading] = useState(true);

    // 📌 [초기화 로직] 페이지 로드시 실행되는 효과
    useEffect(() => {
        // 1. 이전 단계(Intro)에서 저장한 사용자 정보(업종, 직무 등)를 가져옵니다.
        const savedInfo = localStorage.getItem("diagnosis_info");

        // 정보가 없으면 설문 시작 전으로 판단하여 인트로 페이지로 내보냅니다.
        if (!savedInfo) {
            router.replace("/diagnosis/intro");
            return;
        }

        const { isDesign } = JSON.parse(savedInfo);

        // 2. 직무(isDesign)에 따라 설문 문항 데이터셋을 구성합니다.
        let targetQuestions = [...BASIC_QUESTIONS];
        if (isDesign) {
            targetQuestions = [...targetQuestions, ...ADVANCED_QUESTIONS];
        }

        // 질문 목록 상태를 업데이트합니다.
        setQuestions(targetQuestions);

        // 3. [임시 저장 로직] 이전에 작성 중이었던 데이터가 있는지 확인합니다.
        const savedAnswers = localStorage.getItem("diagnosis_answers_temp");
        const savedIndex = localStorage.getItem("diagnosis_index_temp");

        // 저장된 답변 데이터가 있으면 상태에 복원합니다.
        if (savedAnswers) {
            try {
                setAnswers(JSON.parse(savedAnswers));
            } catch (e) {
                console.error("저장된 답변 형식이 올바르지 않습니다.", e);
            }
        }

        // 저장된 진행 순서(Index)가 있으면 범위를 확인한 뒤 복원합니다.
        if (savedIndex) {
            const index = parseInt(savedIndex, 10);
            // 현재 구성된 질문 목록의 범위를 벗어나지 않는 경우에만 위치를 이동합니다.
            if (!isNaN(index) && index >= 0 && index < targetQuestions.length) {
                setCurrentIndex(index);
            }
        }

        // 로딩 상태를 해제하여 설문 화면을 보여줍니다.
        setLoading(false);
    }, [router]);

    // 📌 [자동 저장 기능] 답변이나 현재 위치가 바뀔 때마다 로컬 스토리지에 저장
    useEffect(() => {
        // 로딩 중이 아니고 질문 목록이 준비된 경우에만 임시 저장을 수행합니다.
        if (!loading && questions.length > 0) {
            localStorage.setItem("diagnosis_answers_temp", JSON.stringify(answers));
            localStorage.setItem("diagnosis_index_temp", currentIndex.toString());
        }
    }, [answers, currentIndex, loading, questions.length]);

    const handleAnswer = (score: number) => {
        setAnswers((prev) => ({ ...prev, [questions[currentIndex].id]: score }));

        // Auto advance after short delay for better UX
        setTimeout(() => {
            if (currentIndex < questions.length - 1) {
                setCurrentIndex((prev) => prev + 1);
            }
        }, 250);
    };

    const handleNext = () => {
        if (currentIndex < questions.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            finishSurvey();
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    const finishSurvey = () => {
        // Save final answers
        localStorage.setItem("diagnosis_answers", JSON.stringify(answers));

        // Clear temporary storage
        localStorage.removeItem("diagnosis_answers_temp");
        localStorage.removeItem("diagnosis_index_temp");

        router.push("/diagnosis/loading");
    };

    // 데이터를 불러오는 중이거나 질문 목록이 없는 경우 로딩 화면을 표시합니다.
    if (loading || questions.length === 0) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    // 현재 표시할 질문과 그에 대한 기존 답변이 있는지 확인합니다.
    const currentQuestion = questions[currentIndex];

    // 🚩 오류 방어 코드: currentQuestion이 정의되지 않은 경우를 대비합니다 (Safety Check)
    if (!currentQuestion) {
        return <div className="min-h-screen flex items-center justify-center">오류가 발생했습니다. 다시 시도해 주세요.</div>;
    }

    // 진척도 계산 (0% ~ 100%)
    const progress = ((currentIndex + 1) / questions.length) * 100;

    // 현재 질문에 대한 이전 답변 데이터(score)를 가져옵니다.
    const currentAnswer = answers[currentQuestion.id];

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4">
            {/* Top Bar with Progress */}
            <div className="w-full max-w-2xl mt-4 mb-8">
                <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">
                    <span>Question {currentIndex + 1} / {questions.length}</span>
                    <span>{Math.round(progress)}% Complete</span>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-indigo-600 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Question Card */}
            <div className="w-full max-w-2xl bg-white rounded-3xl shadow-lg border border-slate-100 p-6 md:p-12 min-h-[400px] flex flex-col justify-between animate-fade-in-up">

                <div className="mb-8">
                    <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full mb-4">
                        {currentQuestion.category}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
                        {currentQuestion.question}
                    </h2>
                    {currentQuestion.isAdvanced && (
                        <p className="mt-2 text-sm text-amber-600 font-medium flex items-center gap-1">
                            * 전문가용 심화 문항입니다.
                        </p>
                    )}
                </div>

                {/* Options */}
                <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((score) => (
                        <button
                            key={score}
                            onClick={() => handleAnswer(score)}
                            className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between group ${currentAnswer === score
                                ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-bold"
                                : "border-slate-100 hover:border-indigo-300 hover:bg-slate-50 text-slate-600"
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border ${currentAnswer === score ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-300 group-hover:border-indigo-400"
                                    }`}>
                                    {score}
                                </div>
                                <span>
                                    {score === 1 && "전혀 그렇지 않다"}
                                    {score === 2 && "그렇지 않다"}
                                    {score === 3 && "보통이다"}
                                    {score === 4 && "그렇다"}
                                    {score === 5 && "매우 그렇다"}
                                </span>
                            </div>
                            {currentAnswer === score && <CheckCircle2 className="w-5 h-5 text-indigo-600" />}
                        </button>
                    ))}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-10 pt-6 border-t border-slate-100">
                    <button
                        onClick={handlePrev}
                        disabled={currentIndex === 0}
                        className="px-6 py-2 text-slate-500 font-medium hover:text-indigo-600 disabled:opacity-30 disabled:hover:text-slate-500 flex items-center gap-2 transition"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        이전
                    </button>

                    <button
                        onClick={handleNext}
                        disabled={!currentAnswer}
                        className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg flex items-center gap-2"
                    >
                        {currentIndex === questions.length - 1 ? "제출하기" : "다음"}
                        <ArrowRight className="w-4 h-4" />
                    </button>
                </div>

            </div>
        </div>
    );
}
