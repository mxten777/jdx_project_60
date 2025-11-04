import React from "react";

export type Lang = "ko" | "en";

export const translations = {
  ko: {
    home: "홈",
    favorites: "즐겨찾기",
    admin: "관리자",
    brandGuide: "브랜드 가이드",
    quiz: "신조어 퀴즈",
    chatbot: "신조어 챗봇",
    dark: "다크",
    light: "라이트",
    welcome: "ZLang Decoder에 오신 것을 환영합니다!",
    searchPlaceholder: "신조어를 입력하세요 (예: 만반잘부, 갓생)",
    // ...필요시 추가
  },
  en: {
    home: "Home",
    favorites: "Favorites",
    admin: "Admin",
    brandGuide: "Brand Guide",
    quiz: "ZLang Quiz",
    chatbot: "ZLang Chatbot",
    dark: "Dark",
    light: "Light",
    welcome: "Welcome to ZLang Decoder!",
    searchPlaceholder: "Enter a slang word (e.g. 만반잘부, 갓생)",
    // ...add more as needed
  }
};

export const LangContext = React.createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "ko", setLang: () => {} });

export function useT() {
  const { lang } = React.useContext(LangContext);
  return (key: keyof typeof translations["ko"]) => translations[lang][key] || key;
}
