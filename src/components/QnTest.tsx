import Button from "./Button";

export type Question = {
  question: string;
  answer: number;
  choices: string[];
};

type QnTestProps = {
  qnNum: number;
  qn: Question;
};

export default function QnTest({ qnNum, qn }: QnTestProps) {
  return (
    <div className="m-auto p-4 border-2 rounded-2xl">
      <span>
        {qnNum}. {qn.question}
      </span>
      <div className="flex flex-col gap-1">
        {qn.choices.map((c) => (
          <QnChoice choice={c} />
        ))}
      </div>
    </div>
  );
}

type QnChoiceProps = {
  choice: string;
};

function QnChoice({ choice }: QnChoiceProps) {
  return <Button variant="secondary">{choice}</Button>;
}
