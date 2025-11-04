import React from 'react';
import { LangContext } from './i18n';
import type { Lang } from './i18n';
import { useT } from './i18n';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import FavoritesPage from './pages/FavoritesPage';
import AdminPage from './pages/AdminPage';
import BrandGuide from './components/BrandGuide';
import QuizPage from './pages/QuizPage';
import ChatbotPage from './pages/ChatbotPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  const [dark, setDark] = React.useState(() => document.documentElement.classList.contains('dark'));
  const [lang, setLang] = React.useState<Lang>('ko');
  const [navOpen, setNavOpen] = React.useState(false);
  const t = useT();
  React.useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);
  React.useEffect(() => {
    if (navOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [navOpen]);
  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <BrowserRouter>
        <button
          className="fixed top-4 right-4 z-50 bg-brand text-white px-4 py-2 rounded-full shadow hover:bg-brand-dark transition text-lg font-bold"
          onClick={() => setDark(d => !d)}
          aria-label="다크모드 토글"
        >
          {dark ? `☀️ ${t('light')}` : `🌙 ${t('dark')}`}
        </button>
        <button
          className="fixed top-4 left-4 z-50 bg-brand-accent text-brand-dark px-4 py-2 rounded-full shadow hover:bg-brand transition text-lg font-bold"
          onClick={() => setLang(l => l === 'ko' ? 'en' : 'ko')}
          aria-label="언어 토글"
        >
          {lang === 'ko' ? 'EN' : '한글'}
        </button>
        {/* Hamburger for mobile */}
        <button
          className="md:hidden fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white/80 dark:bg-gray-900/80 border border-brand px-4 py-2 rounded-full shadow text-brand font-bold"
          onClick={() => setNavOpen(o => !o)}
          aria-label="메뉴 열기"
        >
          <span className="sr-only">메뉴</span>
          {navOpen ? '✕' : '☰'}
        </button>
        {/* Overlay nav for mobile */}
        <nav className={`fixed inset-0 z-40 bg-white/95 dark:bg-gray-900/95 flex flex-col items-center justify-center gap-8 text-2xl font-bold transition-transform duration-300 md:static md:flex-row md:justify-center md:py-4 md:bg-gray-50 md:dark:bg-gray-900 md:border-b md:mb-6 md:gap-4 md:text-base ${navOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`} style={{ pointerEvents: navOpen || window.innerWidth >= 768 ? 'auto' : 'none' }}>
          <Link to="/" className="font-semibold text-indigo-700 dark:text-indigo-300 hover:underline" onClick={() => setNavOpen(false)}>{t('home')}</Link>
          <Link to="/favorites" className="font-semibold text-pink-600 dark:text-pink-300 hover:underline" onClick={() => setNavOpen(false)}>{t('favorites')}</Link>
          <Link to="/admin" className="font-semibold text-gray-700 dark:text-gray-200 hover:underline" onClick={() => setNavOpen(false)}>{t('admin')}</Link>
          <Link to="/brand-guide" className="font-semibold text-brand-accent dark:text-yellow-300 hover:underline" onClick={() => setNavOpen(false)}>{t('brandGuide')}</Link>
          <Link to="/quiz" className="font-semibold text-green-600 dark:text-green-300 hover:underline" onClick={() => setNavOpen(false)}>{t('quiz')}</Link>
          <Link to="/chatbot" className="font-semibold text-blue-600 dark:text-blue-300 hover:underline" onClick={() => setNavOpen(false)}>{t('chatbot')}</Link>
          <Link to="/dashboard" className="font-semibold text-gray-600 dark:text-gray-300 hover:underline" onClick={() => setNavOpen(false)}>대시보드</Link>
        </nav>
        {/* Main content */}
        <div className="pt-20 md:pt-0">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/detail/:id" element={<DetailPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/brand-guide" element={<BrandGuide />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </LangContext.Provider>
  );
}

export default App;
