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

type SrQueueInfo = {
  currentIndex: number;
  total: number;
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
  studyMode?: "manual" | "sr";
  srQueueInfo?: SrQueueInfo;
  onSrNext?: () => void;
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
  studyMode = "manual",
  srQueueInfo,
  onSrNext,
}: QnTestProps) {
  const [answerState, setAnswerState] = useState<AnswerState>(
    AnswerState.UnAnswered,
  );
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [showQualityRating, setShowQualityRating] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [confirmationMessage, setConfirmationMessage] = useState("");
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
    // Set to TRUE to hide the QualityRating component (it shows when false)
    setShowQualityRating(true);

    // In SR mode, show confirmation and auto-advance after a delay
    if (studyMode === "sr" && srState) {
      setConfirmationMessage(`✓ Rated! Next review: ${formatNextReview(srState.nextReviewDate)}`);
      setShowConfirmation(true);
      // Auto-advance after 1.5 seconds
      setTimeout(() => {
        if (onSrNext) {
          onSrNext();
        }
      }, 1500);
    }
  };

  // Handle completion of SR session
  const handleSrComplete = () => {
    setConfirmationMessage("🎉 SR Session Complete! All due questions reviewed.");
    setShowConfirmation(true);
    // Reset after 3 seconds
    setTimeout(() => {
      setShowConfirmation(false);
    }, 3000);
  };

  const isAnswered = answerState === AnswerState.Answered;
  const correctAnswer = qn.choices[qn.answer - 1];
  const isSrMode = studyMode === "sr";
  const isLastSrQuestion = isSrMode && srQueueInfo && srQueueInfo.currentIndex >= srQueueInfo.total - 1;

  return (
    <div className="m-auto w-full max-w-3xl p-5 border border-zinc-700 rounded-2xl bg-zinc-900/50 backdrop-blur-sm flex flex-col gap-4 shadow-xl shadow-black/20">
      {/* SR Mode Progress Bar */}
      {isSrMode && srQueueInfo && (
        <div className="w-full mb-2">
          <div className="flex justify-between text-xs text-zinc-400 mb-1">
            <span>Question {srQueueInfo.currentIndex + 1} of {srQueueInfo.total}</span>
            <span>{Math.round(((srQueueInfo.currentIndex + 1) / srQueueInfo.total) * 100)}%</span>
          </div>
          <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-300"
              style={{
                width: `${((srQueueInfo.currentIndex + 1) / srQueueInfo.total) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Header with navigation and answer reveal */}
      <div className="flex justify-between items-center gap-4 flex-wrap">
        <Button
          onClick={onPrev}
          disabled={qn.num === 1}
          variant="secondary"
          className="min-w-[80px]"
        >
          ← Prev
        </Button>

        <div className="flex items-center gap-3 flex-wrap flex-1 justify-center">
          {/* SR State Info */}
          {srState && (
            <div className="text-xs text-zinc-400 flex items-center gap-1.5 flex-wrap">
              <span className="px-2.5 py-1 rounded-lg bg-zinc-800/50 border border-zinc-700 whitespace-nowrap">
                Interval: {getIntervalDescription(srState.interval)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-800/50 border border-zinc-700 whitespace-nowrap">
                EF: {srState.easeFactor.toFixed(2)}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-zinc-800/50 border border-zinc-700 whitespace-nowrap">
                Next: {formatNextReview(srState.nextReviewDate)}
              </span>
              {srState.repetitions > 0 && (
                <span className="px-2.5 py-1 rounded-lg bg-green-900/40 border border-green-600/30 text-green-300 whitespace-nowrap">
                  🔁 {srState.repetitions}
                </span>
              )}
            </div>
          )}

          {/* Due badge */}
          {isDue && !srState && (
            <span className="text-xs px-2.5 py-1 rounded-lg bg-yellow-600/20 border border-yellow-500/30 text-yellow-300 whitespace-nowrap">
              New
            </span>
          )}

          {/* SR Mode indicator */}
          {isSrMode && (
            <span className="text-xs px-2.5 py-1 rounded-lg bg-violet-600/20 border border-violet-500/30 text-violet-300 whitespace-nowrap">
              SR Mode
            </span>
          )}

          {isAnswered && (
            <div className="text-sm font-medium text-green-300 px-2.5 py-1 rounded-lg bg-green-900/20 border border-green-600/30">
              ✓ Answer: {correctAnswer}
            </div>
          )}
        </div>

        <Button
          onClick={isLastSrQuestion ? handleSrComplete : (onSrNext || onNext)}
          disabled={isLastSrQuestion ? false : isSrMode ? false : qn.num === maxNum}
          className="min-w-[80px]"
        >
          {isLastSrQuestion ? "Complete Session" : "Next →"}
        </Button>
      </div>

      {/* Question */}
      <div className="text-lg font-medium text-zinc-100 leading-relaxed">
        <span className="text-violet-400 font-semibold mr-2">Q{qn.num}.</span>
        {qn.question}
      </div>

      {/* Choices */}
      <div className="flex flex-col gap-3">
        {qn.choices.map((choice, i) => (
          <QnChoice
            key={i}
            choice={choice}
            isSelected={selectedChoice === i}
            isCorrect={isAnswered ? i === qn.answer - 1 : null}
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

      {/* Show confirmation after quality rating (manual mode) or SR auto-advance */}
      {showConfirmation && (
        <div className="mt-2 p-3 bg-green-900/30 border border-green-600/40 rounded-lg text-green-300 text-sm text-center animate-pulse">
          {confirmationMessage}
        </div>
      )}

      {/* SR Session Complete */}
      {isLastSrQuestion && showConfirmation && (
        <div className="mt-4 p-4 bg-violet-900/30 border border-violet-500/40 rounded-lg text-violet-300 text-center">
          <div className="text-xl mb-2">🎉</div>
          <div className="font-medium">SR Session Complete!</div>
          <div className="text-sm text-zinc-400 mt-1">
            All {srQueueInfo?.total} due questions reviewed.
          </div>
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
  let baseClass =
    "transition-all duration-200 rounded-lg px-4 py-3 text-left border-2 font-medium";

  if (disabled) {
    if (isSelected) {
      // User's selected answer - red if wrong, green if correct
      if (isCorrect === true) {
        baseClass +=
          " bg-green-900/40 border-green-500 text-green-200 shadow-lg shadow-green-500/20";
      } else {
        baseClass +=
          " bg-red-900/40 border-red-500 text-red-200 shadow-lg shadow-red-500/20";
      }
    } else if (isCorrect === true) {
      // Correct answer (not selected by user) - green highlight
      baseClass +=
        " bg-green-900/40 border-green-500 text-green-200 shadow-lg shadow-green-500/20";
    } else {
      // Other incorrect answers - muted
      baseClass += " bg-zinc-800/50 border-zinc-700 text-zinc-500";
    }
  } else {
    // Not answered yet - interactive state
    if (isSelected) {
      baseClass +=
        " bg-violet-900/30 border-violet-500 text-violet-200 shadow-lg shadow-violet-500/20";
    } else {
      baseClass +=
        " bg-zinc-800 hover:bg-zinc-700 border-zinc-700 text-zinc-300 hover:border-zinc-600 hover:shadow-lg";
    }
  }

  return (
    <button className={baseClass} onClick={onClick} disabled={disabled}>
      {choice}
    </button>
  );
}
