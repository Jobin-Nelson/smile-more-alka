import { useState, useEffect } from "react";
import Button from "./Button";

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
};

const IsCorrect = {
  UnAnswered: 0,
  Correct: 1,
  NotCorrect: 2,
} as const;
type IsCorrect = (typeof IsCorrect)[keyof typeof IsCorrect];

export default function QnTest({ qn, onPrev, onNext, maxNum }: QnTestProps) {
  const [isCorrect, setIsCorrect] = useState<IsCorrect>(IsCorrect.UnAnswered);

  // Reset answer state when question changes (new question object reference)
  useEffect(() => {
    setIsCorrect(IsCorrect.UnAnswered);
  }, [qn]);

  console.log(isCorrect);
  return (
    <div className="m-auto p-4 border-2 rounded-2xl flex flex-col gap-1">
      <div className="h-10 flex justify-between items-center">
        <Button onClick={onPrev} disabled={qn.num == 1}>
          Prev
        </Button>
        {isCorrect !== IsCorrect.UnAnswered && (
          <div>Ans: {qn.choices[qn.answer - 1]}</div>
        )}
        <Button onClick={onNext} disabled={qn.num == maxNum}>
          Next
        </Button>
      </div>
      <span>
        {qn.num}. {qn.question}
      </span>
      {qn.choices.map((c, i) => (
        <QnChoice
          key={i}
          choice={c}
          onClick={() =>
            i == qn.answer
              ? setIsCorrect((_) => IsCorrect.Correct)
              : setIsCorrect((_) => IsCorrect.NotCorrect)
          }
        />
      ))}
    </div>
  );
}

type QnChoiceProps = {
  choice: string;
  onClick: () => void;
};

function QnChoice({ choice, onClick }: QnChoiceProps) {
  return (
    <Button variant="secondary" onClick={onClick}>
      {choice}
    </Button>
  );
}
