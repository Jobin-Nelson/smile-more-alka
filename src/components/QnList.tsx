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
  dueCount: number;
};

type QnYearListProps = {
  qnYearList: QnYear[];
  selectedQnYear: number;
  selectYear: (num: number) => void;
  dueCounts: Record<number, number>;
};
export default function QnYearList({
  qnYearList,
  selectedQnYear,
  selectYear,
  dueCounts,
}: QnYearListProps) {
  return (
    <div className="flex flex-col gap-4">
      {qnYearList.map((q) => (
        <QnYearItem
          key={q.year}
          qnYear={q}
          selectedQnYear={selectedQnYear}
          selectYear={selectYear}
          dueCount={dueCounts[q.year] ?? 0}
        />
      ))}
    </div>
  );
}

function QnYearItem({
  qnYear,
  selectedQnYear,
  selectYear,
  dueCount,
}: QnYearItemProps) {
  return (
    <Button
      variant={selectedQnYear == qnYear.year ? "primary" : "secondary"}
      onClick={() => selectYear(qnYear.year)}
      className="justify-between"
    >
      <span>
        {qnYear.year} - #{qnYear.questions.length}
      </span>
      {dueCount > 0 && (
        <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
          {dueCount} due
        </span>
      )}
    </Button>
  );
}
