"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Language = "en" | "hi";
type LanguageContext = {
  language: Language;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContext | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  function toggleLanguage() {
    const next = language === "en" ? "hi" : "en";
    setLanguage(next);
    document.documentElement.lang = next;
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("LanguageProvider is required.");
  return context;
}
