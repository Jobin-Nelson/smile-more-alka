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
    <div className="flex flex-col gap-2 animate-fade-in">
      <div className="px-2 py-1 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
        Years
      </div>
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
  const isSelected = selectedQnYear == qnYear.year;

  return (
    <Button
      variant={isSelected ? "primary" : "secondary"}
      onClick={() => selectYear(qnYear.year)}
      className="justify-between gap-2 w-full animate-slide-in"
    >
      <span className="truncate font-medium text-sm">{qnYear.year}</span>
      <span className="text-xs text-zinc-500 flex-shrink-0">
        #{qnYear.questions.length}
      </span>
      {dueCount > 0 && (
        <span className="bg-red-500/20 text-red-300 border border-red-500/30 text-xs px-2 py-0.5 rounded-full flex-shrink-0 font-medium animate-pulse">
          {dueCount} due
        </span>
      )}
    </Button>
  );
}
