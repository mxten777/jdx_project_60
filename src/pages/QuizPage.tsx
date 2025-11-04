import React from "react";
import { motion } from "framer-motion";
import Toast from "../components/Toast";

const quizData = [
  {
    question: "'만반잘부'의 뜻은?",
    options: [
      "만나서 반갑습니다. 잘 부탁드립니다.",
      "만두 반찬 잘 부서짐",
      "만나서 반가운 잘생긴 부자",
      "만화 반전 잘 부각됨"
    ],
    answer: 0
  },
  {
    question: "'갓생'은 어떤 의미일까요?",
    options: [
      "신을 믿는 삶",
      "모범적이고 성실한 삶",
      "갓을 쓰는 생활",
      "갓 태어난 생명"
    ],
    answer: 1
  },
  {
    question: "'꾸안꾸'는 어떤 스타일?",
    options: [
      "꾸민 듯 안 꾸민 스타일",
      "꾸미지 않은 꾸러기",
      "꾸준히 안 꾸미는 사람",
      "꾸벅꾸벅 졸음"
    ],
    answer: 0
  }
];

export default function QuizPage() {
  const [step, setStep] = React.useState(0);
  const [score, setScore] = React.useState(0);
  const [selected, setSelected] = React.useState<number | null>(null);
  const [toast, setToast] = React.useState<{ message: string; type?: "success" | "error" | "info" } | null>(null);

  const current = quizData[step];
  const handleSelect = (idx: number) => {
    setSelected(idx);
    if (idx === current.answer) {
      setScore(s => s + 1);
      setToast({ message: "정답입니다!", type: "success" });
    } else {
      setToast({ message: "오답입니다!", type: "error" });
    }
    setTimeout(() => {
      setSelected(null);
      setStep(s => s + 1);
    }, 1200);
  };
  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setSelected(null);
  };

  if (step >= quizData.length) {
    return (
  <div className="max-w-xl mx-auto py-10 px-4 text-center premium-glass">
        <motion.h2 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="text-2xl font-bold mb-6 premium-gradient py-4 px-4 rounded-2xl shadow-lg">퀴즈 결과</motion.h2>
  <div className="text-3xl font-bold text-brand-dark mb-4 premium-gradient2 py-2 px-4 rounded-xl shadow">{score} / {quizData.length}점</div>
  <button onClick={handleRestart} className="premium-gradient2 text-white px-6 py-3 rounded-xl text-xl font-bold mt-4 hover:opacity-90">다시 풀기</button>
      </div>
    );
  }

  return (
  <div className="max-w-xl mx-auto py-10 px-4 premium-glass">
      <motion.h2 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="text-2xl font-bold mb-6 premium-gradient py-4 px-4 rounded-2xl shadow-lg">신조어 퀴즈</motion.h2>
  <div className="text-lg font-semibold mb-4 premium-card p-4">Q{step + 1}. {current.question}</div>
      <ul className="space-y-3 mb-8">
        {current.options.map((opt, i) => (
          <li key={i}>
            <button
              className={`w-full px-5 py-4 rounded-xl text-lg font-bold border-2 transition focus:outline-none focus:ring-2 focus:ring-brand premium-card
                ${selected === null ? "border-brand-light hover:bg-brand-light hover:text-brand-dark" :
                  i === current.answer ? "border-green-500 bg-green-50 text-green-700" :
                  selected === i ? "border-red-500 bg-red-50 text-red-700" : "border-gray-200 bg-gray-50 text-gray-400"}`}
              disabled={selected !== null}
              onClick={() => handleSelect(i)}
            >
              {opt}
            </button>
          </li>
        ))}
      </ul>
      <div className="text-right text-gray-400">{step + 1} / {quizData.length}</div>
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
