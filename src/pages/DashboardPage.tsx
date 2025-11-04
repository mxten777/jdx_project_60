import React from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "전체 신조어", value: 128 },
  { label: "오늘 등록", value: 3 },
  { label: "즐겨찾기 수", value: 42 },
  { label: "퀴즈 참여자", value: 17 },
  { label: "챗봇 질문 수", value: 29 },
];

const chartData = [
  { day: "월", value: 5 },
  { day: "화", value: 8 },
  { day: "수", value: 6 },
  { day: "목", value: 10 },
  { day: "금", value: 7 },
  { day: "토", value: 3 },
  { day: "일", value: 2 },
];

export default function DashboardPage() {
  return (
  <div className="max-w-3xl mx-auto py-10 px-4 premium-glass">
      <motion.h2 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
        className="text-2xl font-bold mb-6 premium-gradient py-4 px-4 rounded-2xl shadow-lg">SaaS 대시보드 & 통계</motion.h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-10">
        {stats.map((s, i) => (
          <div key={i} className="premium-card p-6 flex flex-col items-center">
            <div className="text-3xl font-bold text-brand-dark mb-2">{s.value}</div>
            <div className="text-lg text-gray-500 dark:text-gray-200">{s.label}</div>
          </div>
        ))}
      </div>
  <div className="premium-card p-6">
        <div className="font-bold text-brand-dark mb-4">주간 신조어 등록 추이</div>
        <div className="flex items-end gap-3 h-40">
          {chartData.map((d, i) => (
            <div key={i} className="flex flex-col items-center w-8">
              <div className="bg-brand-accent rounded-t-lg" style={{ height: `${d.value * 15}px`, width: '100%' }}></div>
              <div className="text-xs mt-2 text-gray-400 dark:text-gray-200">{d.day}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
