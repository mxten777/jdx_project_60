import React from "react";
import { motion } from "framer-motion";
import Toast from "../components/Toast";

const welcome = "안녕하세요! 신조어 챗봇입니다. 궁금한 신조어를 물어보세요.";

const sampleAnswers: Record<string, string> = {
  "만반잘부": "'만나서 반갑습니다. 잘 부탁드립니다'의 줄임말이에요.",
  "갓생": "'모범적이고 성실한 삶'을 의미하는 신조어입니다.",
  "꾸안꾸": "'꾸민 듯 안 꾸민 스타일'을 뜻합니다.",
  "스불재": "'스스로 불러온 재앙'의 줄임말이에요.",
  "갑분싸": "'갑자기 분위기 싸해짐'을 의미합니다.",
  "알잘딱깔센": "'알아서 잘 딱 깔끔하고 센스 있게'의 줄임말입니다."
};

export default function ChatbotPage() {
  const [messages, setMessages] = React.useState([
    { from: "bot", text: welcome }
  ]);
  const [input, setInput] = React.useState("");
  const [toast, setToast] = React.useState<{ message: string; type?: "success" | "error" | "info" } | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (!input.trim()) {
      setToast({ message: "질문을 입력해 주세요.", type: "error" });
      return;
    }
    setMessages(msgs => [...msgs, { from: "user", text: input }]);
    setTimeout(() => {
      const answer = sampleAnswers[input.trim()] || "죄송해요, 아직 모르는 신조어예요.";
      setMessages(msgs => [...msgs, { from: "bot", text: answer }]);
      setToast({ message: "답변이 도착했습니다!", type: "success" });
    }, 900);
    setInput("");
    inputRef.current?.focus();
  };

  return (
  <div className="max-w-xl mx-auto py-10 px-4 premium-glass">
      <motion.h2 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="text-2xl font-bold mb-6 premium-gradient py-4 px-4 rounded-2xl shadow-lg">신조어 챗봇</motion.h2>
  <div className="premium-card p-6 mb-4 h-96 overflow-y-auto flex flex-col gap-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.from === "bot" ? "justify-start" : "justify-end"}`}>
            <div className={`px-4 py-2 rounded-xl max-w-xs text-lg ${msg.from === "bot" ? "premium-gradient2" : "premium-gradient"}`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
          className="flex-1 border-2 border-brand-light rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-brand premium-card"
          placeholder="신조어를 입력해 보세요"
          aria-label="신조어 질문 입력"
        />
        <button
          onClick={handleSend}
          className="premium-gradient text-white px-6 py-3 rounded-xl text-lg font-bold hover:opacity-90 transition"
        >전송</button>
      </div>
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
