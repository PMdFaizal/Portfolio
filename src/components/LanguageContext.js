'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { en, ja } from '@/data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');
  const [translationsData, setTranslationsData] = useState(en);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-language');
    if (saved && (saved === 'en' || saved === 'ja')) {
      setLanguage(saved);
      setTranslationsData(saved === 'ja' ? ja : en);
    }
  }, []);

  useEffect(() => {
    // Set the correct translation object based on language
    setTranslationsData(language === 'ja' ? ja : en);
    localStorage.setItem('portfolio-language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ja' : 'en'));
  };

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t: translationsData,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: 'en',
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: en,
    };
  }
  return context;
}

