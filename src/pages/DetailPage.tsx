import React from "react";
import Toast from "../components/Toast";

import { Heart, Volume2, BookOpen, Share2, Copy, Info, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

// 샘플 상세 데이터 및 관련 신조어
const mockDetail = {
  word: "만반잘부",
  meaning: "만나서 반갑습니다. 잘 부탁드립니다.",
  explanation: "친구 또는 처음 만난 사람에게 쓰는 인사 표현으로 '만나서 반갑습니다, 잘 부탁드립니다'의 줄임말입니다. 주로 젊은 세대 사이에서 가볍게 인사할 때 씁니다.",
  origin: "'만나서 반갑습니다, 잘 부탁드립니다'의 앞글자를 따서 만든 신조어입니다.",
  examples: [
    "만반잘부~ 오늘부터 잘 부탁해요.",
    "새로 들어온 친구에게 '만반잘부'라고 인사했어요."
  ],
  tts_text: "만나서 반갑습니다. 잘 부탁드립니다.",
  tags: ["인사", "줄임말"],
  popularity: 95
};
const relatedZwords = [
  { word: "사바사", meaning: "사람마다 다르다(사람 by 사람)" },
  { word: "갑분싸", meaning: "갑자기 분위기 싸해짐" },
  { word: "알잘딱깔센", meaning: "알아서 잘 딱 깔끔하고 센스 있게" }
];

export default function DetailPage() {
  const [isFavorite, setIsFavorite] = React.useState(false);
  const [ttsPlaying, setTtsPlaying] = React.useState(false);
  const [toast, setToast] = React.useState<{ message: string; type?: "success" | "error" | "info" } | null>(null);

  // TTS (Web Speech API) 고도화
  const handleTTS = () => {
    if (window.speechSynthesis) {
      const utter = new window.SpeechSynthesisUtterance(mockDetail.tts_text);
      utter.lang = "ko-KR";
      utter.onstart = () => setTtsPlaying(true);
      utter.onend = () => setTtsPlaying(false);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
      setToast({ message: "음성 안내를 시작합니다.", type: "info" });
    }
  };
  const handleTTSStop = () => {
    window.speechSynthesis.cancel();
    setTtsPlaying(false);
  };

  // 복사/공유/피드백
  const handleCopy = () => {
    navigator.clipboard.writeText(mockDetail.meaning);
    setToast({ message: "복사 완료!", type: "success" });
  };
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: mockDetail.word, text: mockDetail.meaning });
      setToast({ message: "공유 창을 열었습니다.", type: "info" });
    } else {
      setToast({ message: "공유 기능은 모바일에서 지원됩니다.", type: "error" });
    }
  };

  return (
    <div className="max-w-xl mx-auto py-10 px-2 sm:px-4 md:px-8">
      {/* Toast UI */}
      {toast && (
  <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="premium-card p-7 space-y-5">
        <div className="flex items-center gap-2 text-3xl font-bold text-brand mb-2">
          <BookOpen className="w-8 h-8 text-white drop-shadow" aria-hidden="true" /> {mockDetail.word}
        </div>
        <div className="text-xl text-brand-dark font-semibold mb-1 premium-gradient2 py-2 px-4 rounded-xl shadow">{mockDetail.meaning}</div>
        <div className="text-gray-700 mb-2">{mockDetail.explanation}</div>
        <div className="flex items-center gap-2 text-gray-500 text-base mb-2">
          <Info className="w-5 h-5 text-white" />
          <span className="premium-badge">{mockDetail.origin}</span>
        </div>
        <ul className="list-disc pl-6 text-gray-700 mb-2">
          {mockDetail.examples.map((ex, i) => (
            <li key={i}>{ex}</li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 mt-2">
          {mockDetail.tags.map((tag) => (
            <span key={tag} className="premium-badge">#{tag}</span>
          ))}
        </div>
        <div className="flex gap-3 mt-4 flex-wrap">
          <button
            onClick={ttsPlaying ? handleTTSStop : handleTTS}
            className={`flex items-center gap-1 px-4 py-2 rounded-xl text-lg font-bold transition ${ttsPlaying ? 'bg-brand-accent text-white' : 'bg-brand-light text-brand-dark hover:bg-brand'}`}
            aria-label="음성듣기"
          >
            <Volume2 className="w-6 h-6" aria-hidden="true" /> {ttsPlaying ? '음성 정지' : '발음듣기'}
          </button>
          <button
            onClick={() => {
              setIsFavorite((f) => !f);
              setToast({ message: isFavorite ? '즐겨찾기 해제!' : '즐겨찾기에 추가!', type: isFavorite ? 'info' : 'success' });
            }}
            className={`flex items-center gap-1 px-4 py-2 rounded-xl text-lg font-bold transition ${isFavorite ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-500 hover:bg-pink-50'}`}
            aria-label="즐겨찾기"
          >
            <Heart className="w-6 h-6" fill={isFavorite ? '#ec4899' : 'none'} /> 즐겨찾기
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-4 py-2 rounded-xl text-lg font-bold bg-brand-light text-brand-dark hover:bg-brand transition"
            aria-label="복사하기"
          >
            <Copy className="w-6 h-6" aria-hidden="true" /> 복사
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-1 px-4 py-2 rounded-xl text-lg font-bold bg-brand-light text-brand-dark hover:bg-brand transition"
            aria-label="공유하기"
          >
            <Share2 className="w-6 h-6" aria-hidden="true" /> 공유
          </button>
          <button
            onClick={() => setToast({ message: '피드백 기능은 준비 중입니다.', type: 'info' })}
            className="flex items-center gap-1 px-4 py-2 rounded-xl text-lg font-bold bg-gray-100 text-gray-500 hover:bg-brand-light transition"
            aria-label="피드백 보내기"
          >
            <RefreshCw className="w-6 h-6" aria-hidden="true" /> 피드백
          </button>
        </div>
        <div className="text-base text-gray-400">인기지수: {mockDetail.popularity}</div>
        {/* 관련 신조어 추천 */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-2 text-lg font-bold text-brand-dark">
            <Info className="w-5 h-5" aria-hidden="true" /> 관련 신조어 추천
          </div>
          <div className="flex flex-col gap-2">
            {relatedZwords.map((z) => (
              <div key={z.word} className="bg-brand-light rounded-lg px-4 py-2 text-brand-dark text-base">
                <span className="font-semibold">{z.word}</span> — {z.meaning}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
