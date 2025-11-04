import React from "react";
import Toast from "../components/Toast";
import Modal from "../components/Modal";
import Tooltip from "../components/Tooltip";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Sparkles, Search, Flame, TrendingUp } from "lucide-react";

interface ZwordResult {
  input_word: string;
  normalized: string;
  explanation: string;
  examples: string[];
  tts_text: string;
  register_recommendation: {
    tags: string[];
    category: string;
    frequency: string;
  };
  confidence: number;
  notes: string | null;
}

// 샘플 인기 신조어 데이터

function HomePage() {
const popularZwords = [
  { id: 'z001', word: '갓생', meaning: '모범적이고 성실한 삶', tags: ['자기관리', '삶'] },
  { id: 'z002', word: '만반잘부', meaning: '만나서 반갑습니다. 잘 부탁드립니다.', tags: ['인사', '줄임말'] },
  { id: 'z003', word: '꾸안꾸', meaning: '꾸민 듯 안 꾸민 스타일', tags: ['패션', '스타일'] },
  { id: 'z004', word: '스불재', meaning: '스스로 불러온 재앙', tags: ['비꼼', '유행어'] },
];
const trendingZwords = ['짬바', '플렉스', '존버', '갑분싸', '알잘딱깔센'];

  const { register, handleSubmit, reset } = useForm<{ slang: string }>();
  const [result, setResult] = React.useState<ZwordResult | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [toast, setToast] = React.useState<{ message: string; type?: "success" | "error" | "info" } | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);

  // TODO: 실제 AI 변환 API 호출로 교체
  async function onSubmit(data: { slang: string }) {
    setLoading(true);
    setResult(null);
    setError(null);
    // 샘플: 빈 입력 처리
    if (!data.slang.trim()) {
      setLoading(false);
      setError("신조어를 입력해 주세요.");
      setToast({ message: "신조어를 입력해 주세요.", type: "error" });
      return;
    }
    // 샘플: 에러 케이스 (예: '에러' 입력 시)
    if (data.slang.trim() === "에러") {
      setTimeout(() => {
        setLoading(false);
        setError("AI 해석 중 오류가 발생했습니다. 다시 시도해 주세요.");
        setToast({ message: "AI 해석 실패! 다시 시도해 주세요.", type: "error" });
      }, 1000);
      return;
    }
    setTimeout(() => {
      setResult({
        input_word: data.slang,
        normalized: "만나서 반갑습니다. 잘 부탁드립니다.",
        explanation:
          "친구 또는 처음 만난 사람에게 쓰는 인사 표현으로 '만나서 반갑습니다, 잘 부탁드립니다'의 줄임말입니다. 주로 젊은 세대 사이에서 가볍게 인사할 때 씁니다.",
        examples: [
          "만반잘부~ 오늘부터 잘 부탁해요.",
          "새로 들어온 친구에게 '만반잘부'라고 인사했어요."
        ],
        tts_text: "만나서 반갑습니다. 잘 부탁드립니다.",
        register_recommendation: {
          tags: ["인사", "줄임말"],
          category: "일상",
          frequency: "common"
        },
        confidence: 0.95,
        notes: null
      });
      setLoading(false);
      setToast({ message: "신조어 해석 성공!", type: "success" });
      reset();
    }, 1200);
  }

  return (
  <div className="max-w-xl mx-auto py-20 pt-32 px-4 sm:px-8 md:px-16 lg:px-20 premium-glass mt-48 md:mt-40 lg:mt-56 rounded-[3rem] border border-[#e0e7ff] shadow-2xl" style={{paddingTop: '6rem'}}>
      <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 flex items-center justify-center gap-2 premium-gradient shadow-lg py-6 rounded-2xl">
        <Sparkles className="w-10 h-10 text-white drop-shadow" aria-hidden="true" />
        <span>ZLang Decoder</span>
      </motion.h1>
  <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 mb-8 px-1 sm:px-2 md:px-4" role="search">
    <input
      {...register("slang", { required: true })}
      className="border-2 border-brand-light rounded-xl px-5 py-4 text-2xl md:text-3xl font-semibold focus:outline-none focus:ring-2 focus:ring-brand bg-white/80 placeholder-gray-400 premium-border"
      placeholder="신조어를 입력하세요 (예: 만반잘부, 갓생)"
      aria-label="신조어 입력"
      autoFocus
    />
    <div className="flex flex-row gap-3 justify-end">
      <Tooltip content="입력한 신조어를 해석합니다.">
        <button
          type="submit"
          className="bg-brand text-white px-4 py-2 rounded-lg text-lg font-bold flex items-center gap-1 premium-gradient shadow-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-brand transition disabled:opacity-50 min-w-[80px]"
          disabled={loading}
          aria-label="신조어 변환"
        >
          <Search className="w-5 h-5" aria-hidden="true" /> 변환
        </button>
      </Tooltip>
      <Tooltip content="모달(팝업) 샘플 열기">
        <button
          type="button"
          className="bg-brand-light text-brand-dark px-4 py-2 rounded-lg text-lg font-bold flex items-center gap-1 premium-gradient2 shadow-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-brand transition min-w-[80px]"
          onClick={() => setModalOpen(true)}
          aria-label="모달 열기"
        >
          💬 모달
        </button>
      </Tooltip>
    </div>
  </form>
      {/* Toast UI */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
      {/* Modal UI 샘플 */}
      <Modal open={modalOpen} title="모달 샘플" onClose={() => setModalOpen(false)} actions={
        <button className="bg-brand text-white px-4 py-2 rounded-lg" onClick={() => setModalOpen(false)}>확인</button>
      }>
        <div className="text-lg">이곳은 피드백/안내/확인용 모달입니다.<br/>실제 서비스에서는 삭제, 안내, 경고 등 다양한 용도로 활용할 수 있습니다.</div>
      </Modal>
      {/* Loading UI */}
      {loading && (
        <div className="text-center text-brand-dark text-xl py-8 animate-pulse" role="status">
          AI가 신조어를 해석 중입니다...
        </div>
      )}
      {/* Error UI */}
      {error && !loading && (
        <div className="text-center text-red-500 text-lg py-6" role="alert">
          {error}
        </div>
      )}
      {/* Empty State */}
      {!loading && !result && !error && (
        <div className="text-center text-gray-400 text-lg py-8" aria-live="polite">
          신조어를 입력하면 AI가 친절하게 해석해 드려요!
        </div>
      )}
      {/* Result UI */}
      {result && !loading && !error && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="premium-card p-7 space-y-4 text-lg md:text-xl">
          <div className="text-2xl md:text-3xl font-bold text-brand mb-2">{result.input_word}</div>
          <div className="text-brand-dark text-xl font-semibold mb-1">{result.normalized}</div>
          <div className="text-gray-700 mb-2">{result.explanation}</div>
          <ul className="list-disc pl-6 text-gray-700">
            {result.examples.map((ex, i) => (
              <li key={i}>{ex}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mt-2">
            {result.register_recommendation.tags.map((tag) => (
              <span key={tag} className="bg-brand-light text-brand-dark px-3 py-1 rounded text-base">#{tag}</span>
            ))}
          </div>
          <div className="text-base text-gray-400">AI 신뢰도: {Math.round(result.confidence * 100)}%</div>
        </motion.div>
      )}
      {/* 오늘의 인기 신조어 */}
  <section className="mt-12 mb-8 premium-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Flame className="text-brand-accent w-7 h-7" aria-hidden="true" />
          <h2 className="text-xl md:text-2xl font-bold text-brand-dark">오늘의 인기 신조어</h2>
        </div>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {popularZwords.map((z, i) => (
            <motion.div
              key={z.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="premium-card p-5 flex flex-col gap-2 hover:shadow-xl transition cursor-pointer border-2 border-brand-light"
              tabIndex={0}
              aria-label={`신조어 ${z.word} 카드`}
            >
              <div className="text-2xl font-bold text-brand mb-1 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-brand-accent" /> {z.word}
              </div>
              <div className="text-gray-700 text-lg mb-1">{z.meaning}</div>
              <div className="flex gap-2 flex-wrap">
                {z.tags.map((tag) => (
                  <span key={tag} className="premium-badge">#{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 실시간 검색어 */}
  <section className="mb-12 premium-card p-6">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="text-brand w-6 h-6" aria-hidden="true" />
          <h3 className="text-lg font-semibold text-brand-dark">실시간 검색어</h3>
        </div>
        <div className="flex gap-2 flex-wrap">
          {trendingZwords.map((word, i) => (
            <span key={word} className="bg-brand-light text-brand-dark px-3 py-1 rounded-full text-base animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}>
              {word}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
