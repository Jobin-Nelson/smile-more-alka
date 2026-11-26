import { useState, useMemo } from "react";
import Header from "./components/Header";
import QnYearList from "./components/QnList";
import QnTest from "./components/QnTest";
import { useSpacedRepetition } from "./hooks/useSpacedRepetition";

// Import questions from JSON
import questionsData from "./data/questions.json";

export default function App() {
  const [selectedQnYear, setSelectedQnYear] = useState<number>(2022);
  const [qnNum, setQnNum] = useState<number>(1);

  // Spaced repetition hook
  const { recordAttempt, getState, isDue, getDueCount, generateQuestionId } =
    useSpacedRepetition();

  // Calculate due counts per year for badges
  const yearDueCounts = useMemo(() => {
    const counts: Record<number, number> = {};
    for (const yearData of questionsData) {
      const questionIds = yearData.questions.map((q) =>
        generateQuestionId(yearData.year, q.num),
      );
      counts[yearData.year] = getDueCount(questionIds);
    }
    return counts;
  }, [getDueCount, generateQuestionId]);

  function selectYear(year: number) {
    setSelectedQnYear(() => year);
    setQnNum(1);
  }
  function onPrev() {
    setQnNum((n: number) => n - 1);
  }
  function onNext() {
    setQnNum((n: number) => n + 1);
  }

  const curQns = questionsData.find((q) => q.year === selectedQnYear);
  const curQn = curQns?.questions.find((q) => q.num === qnNum);
  const maxNum =
    curQns?.questions.reduce((max, q) => (max.num > q.num ? max : q)).num ?? 1;

  // Get current question ID for spaced repetition
  const curQuestionId = curQns ? generateQuestionId(curQns.year, qnNum) : null;
  const curSRState = curQuestionId ? getState(curQuestionId) : undefined;
  const curIsDue = curQuestionId ? isDue(curQuestionId) : false;

  // Fallback if question not found (shouldn't happen with valid data)
  if (!curQn) {
    return (
      <div className="max-w-3xl mx-auto flex flex-col p-4 gap-3">
        <Header />
        <div>Question not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Header />
      <main className="flex-1 flex w-full max-w-7xl mx-auto px-4 py-4 gap-6">
        <aside className="w-32 sm:w-40 flex-shrink-0">
          <QnYearList
            qnYearList={questionsData}
            selectedQnYear={selectedQnYear}
            selectYear={selectYear}
            dueCounts={yearDueCounts}
          />
        </aside>

        <div className="flex-1 min-w-0">
          <QnTest
            key={curQuestionId}
            qn={curQn}
            onNext={onNext}
            onPrev={onPrev}
            maxNum={maxNum}
            questionId={curQuestionId}
            srState={curSRState}
            isDue={curIsDue}
            onRecordAttempt={recordAttempt}
          />
        </div>
      </main>
    </div>
  );
}
