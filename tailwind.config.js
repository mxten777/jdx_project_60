/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Pretendard", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: '#6366f1', // 메인 인디고
          light: '#a5b4fc',
          dark: '#3730a3',
          accent: '#fbbf24', // 포인트 옐로우
          accent2: '#f472b6', // 핑크
          accent3: '#38bdf8', // 블루
          accent4: '#34d399', // 민트
          accent5: '#fbbf24', // 옐로우
          bg: '#f3f4f6', // 더 밝은 배경
          surface: '#fff',
          glass: 'rgba(255,255,255,0.7)',
          glassDark: 'rgba(36,39,54,0.7)',
          error: '#ef4444',
          success: '#22c55e',
        },
        gradient1: 'linear-gradient(135deg, #6366f1 0%, #a5b4fc 100%)',
        gradient2: 'linear-gradient(135deg, #f472b6 0%, #38bdf8 100%)',
        gradient3: 'linear-gradient(135deg, #fbbf24 0%, #34d399 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
        premium: '0 4px 24px 0 rgba(99,102,241,0.12), 0 1.5px 6px 0 rgba(244,114,182,0.10)',
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #6366f1 0%, #a5b4fc 100%)',
        'gradient-pinkblue': 'linear-gradient(135deg, #f472b6 0%, #38bdf8 100%)',
        'gradient-yellowgreen': 'linear-gradient(135deg, #fbbf24 0%, #34d399 100%)',
      },
    },
  },
  plugins: [],
}

