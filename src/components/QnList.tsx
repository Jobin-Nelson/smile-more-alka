import Button from "./Button";
import type { Question } from "./QnTest";

type QnYear = {
  year: number;
  questions: Question[];
};

type QnYearItemProps = {
  qnYear: QnYear;
  selectedQnYear: number;
  selectYear: (num: number) => void;
};

type QnYearListProps = {
  qnYearList: QnYear[];
  selectedQnYear: number;
  selectYear: (num: number) => void;
};
export default function QnYearList({
  qnYearList,
  selectedQnYear,
  selectYear,
}: QnYearListProps) {
  return (
    <div className="flex flex-col gap-4">
      {qnYearList.map((q) => (
        <QnYearItem
          key={q.year}
          qnYear={q}
          selectedQnYear={selectedQnYear}
          selectYear={selectYear}
        />
      ))}
    </div>
  );
}

function QnYearItem({ qnYear, selectedQnYear, selectYear }: QnYearItemProps) {
  return (
    <Button
      variant={selectedQnYear == qnYear.year ? "primary" : "secondary"}
      onClick={() => selectYear(qnYear.year)}
    >
      {qnYear.year} - #{qnYear.questions.length}
    </Button>
  );
}
