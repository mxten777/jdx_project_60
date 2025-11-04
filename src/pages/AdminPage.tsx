import React from "react";
import Toast from "../components/Toast";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Pencil, Trash2, PlusCircle, CheckCircle, Clock } from "lucide-react";

const mockZwords = [
  { id: "z001", word: "만반잘부", meaning: "만나서 반갑습니다. 잘 부탁드립니다.", tags: ["인사", "줄임말"], approved: true, updatedAt: "2025-11-04 10:00" },
  { id: "z002", word: "갓생", meaning: "모범적이고 성실한 삶, 규칙적으로 자기관리를 잘하는 생활.", tags: ["삶", "자기관리"], approved: false, updatedAt: "2025-11-03 09:30" }
];
const changeLogs = [
  { id: 1, word: "갓생", action: "수정", admin: "admin01", time: "2025-11-03 09:30" },
  { id: 2, word: "만반잘부", action: "승인", admin: "admin02", time: "2025-11-04 10:00" }
];

type ZwordForm = {
  word: string;
  meaning: string;
  tags: string;
};

export default function AdminPage() {
  const { register, handleSubmit, reset } = useForm<ZwordForm>();
  const [zwords, setZwords] = React.useState(mockZwords);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editForm, setEditForm] = React.useState<ZwordForm | null>(null);
  const [toast, setToast] = React.useState<{ message: string; type?: "success" | "error" | "info" } | null>(null);

  // 추가
  const onAdd = (data: ZwordForm) => {
    setZwords([
      ...zwords,
      { id: `z${Math.random().toString().slice(2, 6)}`, word: data.word, meaning: data.meaning, tags: data.tags.split(",").map(t => t.trim()), approved: false, updatedAt: new Date().toLocaleString() }
    ]);
    reset();
    setToast({ message: "신조어가 등록되었습니다.", type: "success" });
  };

  // 수정
  const onEdit = (id: string) => {
    const found = zwords.find(z => z.id === id);
    if (found) {
      setEditingId(id);
      setEditForm({ word: found.word, meaning: found.meaning, tags: found.tags.join(", ") });
      setToast({ message: "수정 모드로 전환되었습니다.", type: "info" });
    }
  };
  const onEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId && editForm) {
      setZwords(zwords.map(z => z.id === editingId ? { ...z, ...editForm, tags: editForm.tags.split(",").map(t => t.trim()), updatedAt: new Date().toLocaleString() } : z));
      setEditingId(null);
      setEditForm(null);
      setToast({ message: "수정이 완료되었습니다.", type: "success" });
    }
  };
  // 삭제
  const onDelete = (id: string) => {
    setZwords(zwords.filter(z => z.id !== id));
    setToast({ message: "삭제되었습니다.", type: "info" });
  };
  // 승인/비승인
  const onApprove = (id: string, value: boolean) => {
    setZwords(zwords.map(z => z.id === id ? { ...z, approved: value } : z));
    setToast({ message: value ? "승인 완료!" : "비승인 처리됨", type: value ? "success" : "info" });
  };

  return (
  <div className="max-w-3xl mx-auto py-10 px-2 sm:px-4 md:px-8 premium-glass">
      {/* Toast UI */}
      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
      <motion.h2 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="text-2xl font-bold flex items-center gap-2 mb-6 premium-gradient py-4 px-4 rounded-2xl shadow-lg">
        <Pencil className="w-7 h-7 text-white drop-shadow" /> 신조어 DB 관리
      </motion.h2>
      {/* 등록 폼 */}
      <form onSubmit={handleSubmit(onAdd)}
        className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-8 premium-card p-4 items-center">
        <input {...register("word", { required: true })} placeholder="신조어" className="border-2 border-brand-light rounded-lg px-3 py-2 text-lg md:col-span-1" />
        <input {...register("meaning", { required: true })} placeholder="뜻/설명" className="border-2 border-brand-light rounded-lg px-3 py-2 text-lg md:col-span-2" />
        <input {...register("tags")} placeholder="태그(쉼표구분)" className="border-2 border-brand-light rounded-lg px-3 py-2 text-lg md:col-span-2" />
        <button type="submit" className="bg-brand hover:bg-brand-dark text-white px-4 py-2 rounded-lg flex items-center gap-1 text-lg w-full md:w-auto md:col-span-1">
          <PlusCircle className="w-5 h-5" /> 등록
        </button>
      </form>
      {/* 목록/수정/승인 */}
      <ul className="space-y-4 mb-10">
        {zwords.map(z => (
          <li key={z.id} className="premium-card p-8 md:p-10 border border-brand/10 shadow-xl mb-8">
            {editingId === z.id ? (
              <form onSubmit={onEditSubmit} className="flex flex-col md:flex-row gap-2 flex-1">
                <input value={editForm?.word || ''} onChange={e => setEditForm(f => f ? { ...f, word: e.target.value } : f)} className="border-2 border-brand-light rounded-lg px-2 py-1 flex-1 text-lg" />
                <input value={editForm?.meaning || ''} onChange={e => setEditForm(f => f ? { ...f, meaning: e.target.value } : f)} className="border-2 border-brand-light rounded-lg px-2 py-1 flex-1 text-lg" />
                <input value={editForm?.tags || ''} onChange={e => setEditForm(f => f ? { ...f, tags: e.target.value } : f)} className="border-2 border-brand-light rounded-lg px-2 py-1 flex-1 text-lg" />
                <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded">저장</button>
                <button type="button" onClick={() => { setEditingId(null); setEditForm(null); setToast({ message: '수정이 취소되었습니다.', type: 'info' }); }} className="bg-gray-300 px-3 py-1 rounded">취소</button>
              </form>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 w-full items-start">
                {/* 신조어 */}
                <div className="font-bold text-brand text-xl md:text-2xl md:col-span-1 whitespace-nowrap flex items-center min-w-[6rem]">{z.word}</div>
                {/* 뜻/설명 (2줄만 보이고, hover시 전체 툴팁) */}
                <div className="text-gray-700 text-lg md:text-xl md:col-span-2 line-clamp-2 truncate flex items-center min-h-[2.5rem]" title={z.meaning}>{z.meaning}</div>
                {/* 태그 (한 줄) */}
                <div className="md:col-span-2 flex flex-wrap gap-2 items-center">
                  {z.tags.map((tag: string) => (
                    <span key={tag} className="premium-badge">#{tag}</span>
                  ))}
                </div>
                {/* 구분선 */}
                <div className="col-span-full border-t border-dashed border-brand/10 my-2"></div>
                {/* 상태/액션 (아래 한 줄, 작고 은은하게) */}
                <div className="md:col-start-2 md:col-span-4 flex flex-wrap gap-4 items-center justify-between text-sm mt-2">
                  <div className="flex gap-3 items-center">
                    {z.approved ? (
                      <span className="flex items-center gap-1 text-green-600 font-medium"><CheckCircle className="w-4 h-4" /> 승인</span>
                    ) : (
                      <span className="flex items-center gap-1 text-gray-400 font-medium"><Clock className="w-4 h-4" /> 미승인</span>
                    )}
                    <button onClick={() => onApprove(z.id, !z.approved)} className={`px-2 py-1 rounded text-xs border ${z.approved ? 'bg-gray-100 text-gray-400 border-gray-200' : 'bg-green-50 text-green-700 border-green-200'}`}>{z.approved ? '비승인' : '승인'}</button>
                  </div>
                  <div className="flex gap-2 items-center text-xs text-gray-400">
                    <span>수정: {z.updatedAt}</span>
                    <button onClick={() => onEdit(z.id)} className="text-blue-400 hover:underline px-2">수정</button>
                    <button onClick={() => onDelete(z.id)} className="text-red-400 hover:underline px-2 flex items-center gap-1"><Trash2 className="w-4 h-4" />삭제</button>
                  </div>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
      {/* 변경 이력/로그 */}
  <div className="premium-card p-4 mt-8">
        <div className="font-bold text-brand-dark mb-2">변경 이력/로그</div>
        <ul className="text-gray-700 text-sm space-y-1">
          {changeLogs.map(log => (
            <li key={log.id}>
              <span className="font-semibold text-brand">{log.word}</span> — {log.action} ({log.admin}, {log.time})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
