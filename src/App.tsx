import { useState, useMemo, useCallback } from "react";
import Header from "./components/Header";
import QnYearList from "./components/QnList";
import QnTest from "./components/QnTest";
import { useSpacedRepetition } from "./hooks/useSpacedRepetition";
import { type QuestionId } from "./lib/spaced-repetition";
import { parseQuestionId } from "./lib/spaced-repetition";

// Import questions from JSON
import questionsData from "./data/questions.json";

type StudyMode = "manual" | "sr";

export default function App() {
  const [selectedQnYear, setSelectedQnYear] = useState<number>(2022);
  const [qnNum, setQnNum] = useState<number>(1);
  const [studyMode, setStudyMode] = useState<StudyMode>("manual");
  const [srQuestionQueue, setSrQuestionQueue] = useState<QuestionId[]>([]);
  const [srQueueIndex, setSrQueueIndex] = useState(0);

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

  // Total due count across all years
  const totalDueCount = useMemo(() => {
    return Object.values(yearDueCounts).reduce((sum, count) => sum + count, 0);
  }, [yearDueCounts]);

  // Build SR question queue - all due questions sorted by nextReviewDate (most overdue first)
  const buildSrQueue = useCallback((): QuestionId[] => {
    const allQuestionIds = questionsData.flatMap((yd) =>
      yd.questions.map((q) => generateQuestionId(yd.year, q.num)),
    );
    const dueIds = allQuestionIds.filter((id): id is QuestionId => isDue(id));
    return dueIds.sort((a, b) => {
      const stateA = getState(a);
      const stateB = getState(b);
      if (!stateA) return -1; // New questions first
      if (!stateB) return 1;
      return (
        new Date(stateA.nextReviewDate).getTime() -
        new Date(stateB.nextReviewDate).getTime()
      );
    });
  }, [getState, isDue, generateQuestionId]);

  // Navigate to a question by ID
  const navigateToQuestion = useCallback((questionId: QuestionId) => {
    const parsed = parseQuestionId(questionId);
    if (parsed) {
      setSelectedQnYear(parsed.year);
      setQnNum(parsed.num);
    }
  }, []);

  // Enter SR study mode
  const enterSrMode = useCallback(() => {
    const queue = buildSrQueue();
    if (queue.length > 0) {
      setSrQuestionQueue(queue);
      setSrQueueIndex(0);
      setStudyMode("sr");
      navigateToQuestion(queue[0]);
    }
    // If no due questions, stay in manual mode (could show toast later)
  }, [buildSrQueue, navigateToQuestion]);

  // Go to next question in SR queue
  const goToNextSrQuestion = useCallback(() => {
    if (srQueueIndex < srQuestionQueue.length - 1) {
      const nextIndex = srQueueIndex + 1;
      setSrQueueIndex(nextIndex);
      navigateToQuestion(srQuestionQueue[nextIndex]);
    } else {
      // Queue exhausted - return to manual mode
      setStudyMode("manual");
      setSrQuestionQueue([]);
      setSrQueueIndex(0);
    }
  }, [srQueueIndex, srQuestionQueue, navigateToQuestion]);

  // Exit SR mode
  const exitSrMode = useCallback(() => {
    setStudyMode("manual");
    setSrQuestionQueue([]);
    setSrQueueIndex(0);
  }, []);

  function selectYear(year: number) {
    // Exit SR mode when manually selecting a year
    if (studyMode === "sr") {
      exitSrMode();
    }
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
        <Header
          totalDueCount={totalDueCount}
          studyMode={studyMode}
          onEnterSrMode={enterSrMode}
          onExitSrMode={exitSrMode}
        />
        <div>Question not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <Header
        totalDueCount={totalDueCount}
        studyMode={studyMode}
        onEnterSrMode={enterSrMode}
        onExitSrMode={exitSrMode}
      />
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
            studyMode={studyMode}
            srQueueInfo={
              studyMode === "sr" && srQuestionQueue.length > 0
                ? { currentIndex: srQueueIndex, total: srQuestionQueue.length }
                : undefined
            }
            onSrNext={studyMode === "sr" ? goToNextSrQuestion : undefined}
          />
        </div>
      </main>
    </div>
  );
}
