import { useState } from "react";
import Header from "./components/Header";
import QnYearList from "./components/QnList";
import QnTest from "./components/QnTest";

export default function App() {
  const [selectedQnYear, setSelectedQnYear] = useState<number>(2022);
  const [qnNum, setQnNum] = useState<number>(1);

  function selectYear(year: number) {
    setSelectedQnYear((_: number) => year);
    selectQn(1);
  }
  function selectQn(num: number) {
    setQnNum((_: number) => num);
  }
  function onPrev() {
    setQnNum((n: number) => n - 1);
  }
  function onNext() {
    setQnNum((n: number) => n + 1);
  }

  const qns = [
    {
      year: 2023,
      questions: [
        {
          num: 1,
          question: "What is your name? (2023)",
          choices: ["John", "Micheal", "Jane", "Bob"],
          answer: 2,
        },
        {
          num: 2,
          question: "What is your pet name? (2023)",
          choices: ["Rocky", "Shadow", "Simba", "puss"],
          answer: 3,
        },
      ],
    },
    {
      year: 2022,
      questions: [
        {
          num: 1,
          question: "What is your name? (2022)",
          choices: ["John", "Micheal", "Jane", "Bob"],
          answer: 2,
        },
        {
          num: 2,
          question: "What is your pet name? (2022)",
          choices: ["Rocky", "Shadow", "Simba", "puss"],
          answer: 3,
        },
      ],
    },
    {
      year: 2021,
      questions: [
        {
          num: 1,
          question: "What is your name? (2021)",
          choices: ["John", "Micheal", "Jane", "Bob"],
          answer: 2,
        },
        {
          num: 2,
          question: "What is your pet name? (2021)",
          choices: ["Rocky", "Shadow", "Simba", "puss"],
          answer: 3,
        },
        {
          num: 3,
          question: "What is your pet name? (2021)",
          choices: ["Rocky", "Shadow", "Simba", "puss"],
          answer: 3,
        },
      ],
    },
  ];

  const curQns = qns.find((q) => q.year == selectedQnYear);
  const curQn = curQns?.questions.find((q) => q.num == qnNum);
  const maxNum = curQns?.questions.reduce((max, q) =>
    max.num > q.num ? max : q,
  ).num ?? 1;

  // Fallback if question not found (shouldn't happen with valid data)
  if (!curQn) {
    return <div className="max-w-3xl mx-auto flex flex-col p-4 gap-3"><Header /><div>Question not found</div></div>;
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col p-4 gap-3">
      <Header />
      <div className="flex">
        <div className="w-30">
          <QnYearList
            qnYearList={qns}
            selectedQnYear={selectedQnYear}
            selectYear={selectYear}
          />
        </div>

        <div className="m-4"></div>

        <div className="flex-auto">
          <QnTest qn={curQn} onNext={onNext} onPrev={onPrev} maxNum={maxNum} />
        </div>
      </div>
    </div>
  );
}
