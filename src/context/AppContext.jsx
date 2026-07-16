import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { translations, format } from '../i18n.js';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState('en');
  const [credits, setCredits] = useState(500);
  const [unlocked, setUnlocked] = useState({}); // { 'emily:gallery': true }
  const [toast, setToast] = useState(null);

  const t = useCallback(
    (key, vars) => {
      const str = translations[lang][key] ?? translations.en[key] ?? key;
      return vars ? format(str, vars) : str;
    },
    [lang]
  );

  const showToast = useCallback((text) => {
    setToast({ text, id: Date.now() });
    setTimeout(() => setToast(null), 2200);
  }, []);

  const unlock = useCallback((key, price) => {
    setCredits((c) => c - price);
    setUnlocked((u) => ({ ...u, [key]: true }));
  }, []);

  const topUp = useCallback((amount) => {
    setCredits((c) => c + amount);
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, credits, unlocked, unlock, topUp, t, toast, showToast }),
    [lang, credits, unlocked, unlock, topUp, t, toast, showToast]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
