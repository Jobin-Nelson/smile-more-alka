import { useState } from "react";
import Button from "./Button";
import QualityRating from "./QualityRating";
import type {
  SRState,
  QuestionId,
  QualityRating as QualityRatingType,
} from "../types/spaced-repetition";
import {
  formatNextReview,
  getIntervalDescription,
} from "../lib/spaced-repetition";

export type Question = {
  num: number;
  question: string;
  answer: number;
  choices: string[];
};

type QnTestProps = {
  qn: Question;
  onPrev: () => void;
  onNext: () => void;
  maxNum: number;
  questionId: QuestionId | null;
  srState: SRState | undefined;
  isDue: boolean;
  onRecordAttempt: (
    questionId: QuestionId,
    quality: QualityRatingType,
    responseTimeMs?: number,
  ) => void;
};

const AnswerState = {
  UnAnswered: 0,
  Answered: 1,
} as const;
type AnswerState = (typeof AnswerState)[keyof typeof AnswerState];

export default function QnTest({
  qn,
  onPrev,
  onNext,
  maxNum,
  questionId,
  srState,
  isDue,
  onRecordAttempt,
}: QnTestProps) {
  const [answerState, setAnswerState] = useState<AnswerState>(
    AnswerState.UnAnswered,
  );
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showQualityRating, setShowQualityRating] = useState(false);
  const [answerStartTime] = useState<number>(() => Date.now());

  const handleChoiceClick = (choiceIndex: number) => {
    if (answerState !== AnswerState.UnAnswered) return;

    setSelectedChoice(choiceIndex);
    setAnswerState(AnswerState.Answered);
  };

  const handleQualityRating = (quality: QualityRatingType) => {
    if (!questionId) return;

    const responseTimeMs = Date.now() - answerStartTime;
    onRecordAttempt(questionId, quality, responseTimeMs);
    setShowQualityRating(false);
    // Note: We don't auto-advance; user clicks Next to continue
  };

  const isAnswered = answerState === AnswerState.Answered;
  const correctAnswer = qn.choices[qn.answer - 1];

  return (
    <div className="m-auto p-4 border-2 rounded-2xl flex flex-col gap-1">
      {/* Header with navigation and answer reveal */}
      <div className="h-10 flex justify-between items-center">
        <Button onClick={onPrev} disabled={qn.num === 1}>
          Prev
        </Button>

        <div className="flex items-center gap-4">
          {/* SR State Info */}
          {srState && (
            <div className="text-xs text-zinc-400 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-zinc-800">
                Interval: {getIntervalDescription(srState.interval)}
              </span>
              <span className="px-2 py-0.5 rounded bg-zinc-800">
                EF: {srState.easeFactor.toFixed(2)}
              </span>
              <span className="px-2 py-0.5 rounded bg-zinc-800">
                Next: {formatNextReview(srState.nextReviewDate)}
              </span>
              {srState.repetitions > 0 && (
                <span className="px-2 py-0.5 rounded bg-green-900/30 text-green-400">
                  🔁 {srState.repetitions}
                </span>
              )}
            </div>
          )}

          {/* Due badge */}
          {isDue && !srState && (
            <span className="text-xs px-2 py-0.5 rounded bg-yellow-600 text-yellow-100">
              New
            </span>
          )}

          {isAnswered && <div className="text-sm">Ans: {correctAnswer}</div>}
        </div>

        <Button onClick={onNext} disabled={qn.num === maxNum}>
          Next
        </Button>
      </div>

      {/* Question */}
      <span className="text-lg font-medium mb-2">
        {qn.num}. {qn.question}
      </span>

      {/* Choices */}
      <div className="flex flex-col gap-2">
        {qn.choices.map((choice, i) => (
          <QnChoice
            key={i}
            choice={choice}
            isSelected={selectedChoice === i}
            isCorrect={isAnswered ? i === qn.answer : null}
            onClick={() => handleChoiceClick(i)}
            disabled={isAnswered}
          />
        ))}
      </div>

      {/* Quality Rating (shown after answering) */}
      <QualityRating
        isVisible={isAnswered && !showQualityRating && questionId !== null}
        onRate={(quality) => {
          setShowQualityRating(true);
          handleQualityRating(quality);
        }}
      />

      {/* Show confirmation after quality rating */}
      {showQualityRating && questionId && srState && (
        <div className="mt-4 p-3 bg-green-900/20 border border-green-600/30 rounded-lg text-green-400 text-sm text-center">
          ✓ Rated! Next review: {formatNextReview(srState.nextReviewDate)}
        </div>
      )}
    </div>
  );
}

type QnChoiceProps = {
  choice: string;
  isSelected: boolean;
  isCorrect: boolean | null; // null = not answered yet, true = correct, false = incorrect
  onClick: () => void;
  disabled: boolean;
};

function QnChoice({
  choice,
  isSelected,
  isCorrect,
  onClick,
  disabled,
}: QnChoiceProps) {
  let baseClass = "transition-colors rounded px-3 py-2 text-left";

  if (disabled) {
    if (isCorrect === true) {
      baseClass += " bg-green-900/30 border border-green-600/50 text-green-300";
    } else if (isCorrect === false) {
      baseClass += " bg-red-900/30 border border-red-600/50 text-red-300";
    } else if (isSelected) {
      baseClass += " bg-zinc-700 border border-zinc-600 text-zinc-300";
    } else {
      baseClass += " bg-zinc-800 border border-zinc-700 text-zinc-400";
    }
  } else {
    baseClass +=
      " bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300";
  }

  return (
    <button className={baseClass} onClick={onClick} disabled={disabled}>
      {choice}
    </button>
  );
}
