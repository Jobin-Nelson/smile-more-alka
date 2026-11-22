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

export default function QnTest({ qn, onPrev, onNext, maxNum }: QnTestProps) {
  return (
    <div className="m-auto p-4 border-2 rounded-2xl flex flex-col gap-1">
      <div className="h-10 flex justify-between items-center">
        <Button onClick={onPrev} disabled={qn.num == 1}>
          Prev
        </Button>
        <Button onClick={onNext} disabled={qn.num == maxNum}>
          Next
        </Button>
      </div>
      <span>
        {qn.num}. {qn.question}
      </span>
      {qn.choices.map((c, i) => (
        <QnChoice key={i} choice={c} />
      ))}
    </div>
  );
}

type QnChoiceProps = {
  choice: string;
};

function QnChoice({ choice }: QnChoiceProps) {
  return <Button variant="secondary">{choice}</Button>;
}
