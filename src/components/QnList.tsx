import Button from "./Button";
import type { Question } from "./QnTest";

type QnYear = {
  year: number;
  questions: Question[];
};

type QnYearItemProps = {
  qnYear: QnYear;
};

type QnYearListProps = {
  qnYearList: QnYear[];
};
export default function QnYearList({ qnYearList }: QnYearListProps) {
  return (
    <div className="flex flex-col gap-4">
      {qnYearList.map((q) => (
        <QnYearItem qnYear={q} />
      ))}
    </div>
  );
}

function QnYearItem({ qnYear }: QnYearItemProps) {
  return (
    <Button variant="secondary">
      {qnYear.year} - #{qnYear.questions.length}
    </Button>
  );
}
