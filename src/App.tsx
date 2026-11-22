import { useState } from "react";
import Header from "./components/Header";
import QnYearList from "./components/QnList";
import QnTest from "./components/QnTest";

export default function App() {
  const [qnYearIdx, setQnYearIdx] = useState<number>(0);
  const [qnIdx, setQnIdx] = useState<number>(0);

  function selectYear(idx: number) {
    setQnYearIdx((_: number) => idx);
    setQnIdx((_: number) => 0);
  }
  function selectQn(idx: number) {
    setQnIdx((_: number) => idx);
  }

  const qns = [
    {
      year: 2023,
      questions: [
        {
          question: "What is your name?",
          choices: ["John", "Micheal", "Jane", "Bob"],
          answer: 2,
        },
        {
          question: "What is your pet name?",
          choices: ["Rocky", "Shadow", "Simba", "puss"],
          answer: 3,
        },
      ],
    },
    {
      year: 2022,
      questions: [
        {
          question: "What is your name?",
          choices: ["John", "Micheal", "Jane", "Bob"],
          answer: 2,
        },
        {
          question: "What is your pet name?",
          choices: ["Rocky", "Shadow", "Simba", "puss"],
          answer: 3,
        },
      ],
    },
    {
      year: 2021,
      questions: [
        {
          question: "What is your name?",
          choices: ["John", "Micheal", "Jane", "Bob"],
          answer: 2,
        },
        {
          question: "What is your pet name?",
          choices: ["Rocky", "Shadow", "Simba", "puss"],
          answer: 3,
        },
      ],
    },
  ];

  return (
    <div className="max-w-3xl mx-auto flex flex-col p-4 gap-3">
      <Header />
      <div className="flex">
        <div className="w-30">
          <QnYearList qnYearList={qns} />
        </div>

        <div className="m-4"></div>

        <div className="flex-auto">
          <QnTest
            qnNum={qnIdx + 1}
            qn={qns.at(qnYearIdx).questions.at(qnIdx)}
          />
        </div>
      </div>
    </div>
  );
}
