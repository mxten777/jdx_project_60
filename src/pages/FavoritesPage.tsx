import React from "react";
import Toast from "../components/Toast";
import { Heart, X, Filter, Search as SearchIcon, Star } from "lucide-react";
import { motion } from "framer-motion";

const mockFavorites = [
  { id: "z001", word: "만반잘부", meaning: "만나서 반갑습니다. 잘 부탁드립니다.", tags: ["인사", "줄임말"] },
  { id: "z002", word: "갓생", meaning: "모범적이고 성실한 삶, 규칙적으로 자기관리를 잘하는 생활.", tags: ["삶", "자기관리"] },
  { id: "z003", word: "꾸안꾸", meaning: "꾸민 듯 안 꾸민 스타일", tags: ["패션", "스타일"] },
  { id: "z004", word: "스불재", meaning: "스스로 불러온 재앙", tags: ["비꼼", "유행어"] },
];
const allTags = Array.from(new Set(mockFavorites.flatMap(f => f.tags)));
const recentZwords = ["짬바", "플렉스", "존버"];
const recommendedZwords = ["갑분싸", "알잘딱깔센"];

export default function FavoritesPage() {
  const [search, setSearch] = React.useState("");
  const [tag, setTag] = React.useState<string | null>(null);
  const [sort, setSort] = React.useState<"recent" | "alpha">("recent");
  const [favorites, setFavorites] = React.useState(mockFavorites);
  const [toast, setToast] = React.useState<{ message: string; type?: "success" | "error" | "info" } | null>(null);

  // 필터/검색/정렬 적용
  const filtered = favorites
    .filter(f => (tag ? f.tags.includes(tag) : true))
    .filter(f => f.word.includes(search) || f.meaning.includes(search))
    .sort((a, b) => sort === "alpha" ? a.word.localeCompare(b.word) : 0);

  const handleRemove = (id: string) => {
    setFavorites(favorites.filter(f => f.id !== id));
    setToast({ message: "즐겨찾기에서 삭제되었습니다.", type: "info" });
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-2 sm:px-4 md:px-8">
      {/* Toast UI */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
      <motion.h2 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="text-2xl font-bold text-pink-600 flex items-center gap-2 mb-6">
        <Heart className="w-7 h-7" fill="#ec4899" /> 즐겨찾기 신조어
      </motion.h2>
      {/* 검색/필터/정렬 */}
      <div className="flex flex-col sm:flex-row gap-2 mb-6 items-center">
        <div className="flex items-center gap-2 flex-1">
          <SearchIcon className="w-5 h-5 text-brand-dark" />
          <input
            type="text"
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              if (e.target.value.length > 0) setToast({ message: '검색어 입력: ' + e.target.value, type: 'info' });
            }}
            placeholder="신조어/뜻 검색"
            className="border-2 border-brand-light rounded-lg px-4 py-2 text-lg flex-1 focus:outline-none focus:ring-2 focus:ring-brand"
            aria-label="즐겨찾기 검색"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-brand-dark" />
          <select
            value={tag || ""}
            onChange={e => {
              setTag(e.target.value || null);
              setToast({ message: e.target.value ? `태그: #${e.target.value}` : '전체 태그', type: 'info' });
            }}
            className="border-2 border-brand-light rounded-lg px-2 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-brand"
            aria-label="태그별 필터"
          >
            <option value="">전체 태그</option>
            {allTags.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-brand-dark font-semibold">정렬</span>
          <button onClick={() => { setSort("recent"); setToast({ message: '최신순 정렬', type: 'info' }); }} className={`px-3 py-1 rounded ${sort === "recent" ? "bg-brand text-white" : "bg-gray-100 text-gray-500"}`}>최신순</button>
          <button onClick={() => { setSort("alpha"); setToast({ message: '가나다순 정렬', type: 'info' }); }} className={`px-3 py-1 rounded ${sort === "alpha" ? "bg-brand text-white" : "bg-gray-100 text-gray-500"}`}>가나다순</button>
        </div>
      </div>
      {/* 즐겨찾기 목록 */}
      {filtered.length === 0 ? (
        <div className="text-gray-400 text-center">조건에 맞는 즐겨찾기 신조어가 없습니다.</div>
      ) : (
        <ul className="space-y-4">
          {filtered.map((fav) => (
            <li key={fav.id} className="premium-card p-5 flex flex-col md:flex-row md:items-center gap-2 relative group border-2 border-brand-light">
              <div className="flex-1 font-semibold text-brand text-xl">{fav.word}</div>
              <div className="flex-1 text-gray-700 text-lg">{fav.meaning}</div>
              <div className="flex gap-1 flex-wrap">
                {fav.tags.map((tag: string) => (
                  <span key={tag} className="premium-badge">#{tag}</span>
                ))}
              </div>
              <button onClick={() => handleRemove(fav.id)} className="absolute top-2 right-2 premium-gradient2 text-white px-2 py-1 rounded-full shadow hover:opacity-90 transition flex items-center gap-1 text-sm" aria-label="즐겨찾기 삭제">
                <X className="w-5 h-5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {/* 최근 본 신조어/추천 신조어 */}
      <div className="mt-10">
        <div className="flex items-center gap-2 mb-2 text-lg font-bold text-brand-dark">
          <Star className="w-5 h-5 text-brand-accent" /> 최근 본 신조어
        </div>
        <div className="flex gap-2 flex-wrap mb-4">
          {recentZwords.map(z => (
            <span key={z} className="premium-badge">{z}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 mb-2 text-lg font-bold text-brand-dark">
          <Star className="w-5 h-5 text-brand-accent" /> 추천 신조어
        </div>
        <div className="flex gap-2 flex-wrap">
          {recommendedZwords.map(z => (
            <span key={z} className="premium-badge">{z}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
