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
  <form onSubmit={handleSubmit(onAdd)} className="flex flex-col md:flex-row gap-2 mb-8 premium-card p-4">
        <input {...register("word", { required: true })} placeholder="신조어" className="border-2 border-brand-light rounded-lg px-3 py-2 flex-1 text-lg" />
        <input {...register("meaning", { required: true })} placeholder="뜻/설명" className="border-2 border-brand-light rounded-lg px-3 py-2 flex-1 text-lg" />
        <input {...register("tags")} placeholder="태그(쉼표구분)" className="border-2 border-brand-light rounded-lg px-3 py-2 flex-1 text-lg" />
        <button type="submit" className="bg-brand hover:bg-brand-dark text-white px-4 py-2 rounded-lg flex items-center gap-1 text-lg">
          <PlusCircle className="w-5 h-5" /> 등록
        </button>
      </form>
      {/* 목록/수정/승인 */}
      <ul className="space-y-4 mb-10">
        {zwords.map(z => (
          <li key={z.id} className="premium-card p-5 flex flex-col md:flex-row md:items-center gap-2 relative group border-2 border-brand-light">
            {editingId === z.id ? (
              <form onSubmit={onEditSubmit} className="flex flex-col md:flex-row gap-2 flex-1">
                <input value={editForm?.word || ''} onChange={e => setEditForm(f => f ? { ...f, word: e.target.value } : f)} className="border-2 border-brand-light rounded-lg px-2 py-1 flex-1 text-lg" />
                <input value={editForm?.meaning || ''} onChange={e => setEditForm(f => f ? { ...f, meaning: e.target.value } : f)} className="border-2 border-brand-light rounded-lg px-2 py-1 flex-1 text-lg" />
                <input value={editForm?.tags || ''} onChange={e => setEditForm(f => f ? { ...f, tags: e.target.value } : f)} className="border-2 border-brand-light rounded-lg px-2 py-1 flex-1 text-lg" />
                <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded">저장</button>
                <button type="button" onClick={() => { setEditingId(null); setEditForm(null); setToast({ message: '수정이 취소되었습니다.', type: 'info' }); }} className="bg-gray-300 px-3 py-1 rounded">취소</button>
              </form>
            ) : (
              <>
                <div className="flex-1 font-semibold text-brand text-xl">{z.word}</div>
                <div className="flex-1 text-gray-700 text-lg">{z.meaning}</div>
                <div className="flex gap-1 flex-wrap">
                  {z.tags.map((tag: string) => (
                    <span key={tag} className="premium-badge">#{tag}</span>
                  ))}
                </div>
                <div className="flex gap-2 items-center">
                  {z.approved ? (
                    <span className="flex items-center gap-1 text-green-600 font-bold"><CheckCircle className="w-5 h-5" /> 승인</span>
                  ) : (
                    <span className="flex items-center gap-1 text-yellow-500 font-bold"><Clock className="w-5 h-5" /> 미승인</span>
                  )}
                  <button onClick={() => onApprove(z.id, !z.approved)} className={`px-2 py-1 rounded ${z.approved ? 'bg-gray-200 text-gray-500' : 'bg-green-500 text-white'}`}>{z.approved ? '비승인' : '승인'}</button>
                </div>
                <div className="text-xs text-gray-400">수정: {z.updatedAt}</div>
                <button onClick={() => onEdit(z.id)} className="text-blue-500 hover:underline px-2">수정</button>
                <button onClick={() => onDelete(z.id)} className="text-red-500 hover:underline px-2 flex items-center gap-1"><Trash2 className="w-4 h-4" />삭제</button>
              </>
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
