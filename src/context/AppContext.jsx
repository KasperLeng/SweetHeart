import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { translations, format } from '../i18n.js';
import { initialThreads } from '../data/chats.js';

const AppContext = createContext(null);

export const CHAT_UNLOCK_PRICE = 50;

// A chat starts unlocked only if the user has already replied in it (has a 'me' message).
// Threads where the girl messaged first and the user hasn't answered start locked.
const seedChatUnlocked = {};
initialThreads.forEach((th) => {
  if (th.messages.some((m) => m.from === 'me')) seedChatUnlocked[th.girlId] = true;
});

export function AppProvider({ children }) {
  const [lang, setLang] = useState('zh');
  const [credits, setCredits] = useState(500);
  const [unlocked, setUnlocked] = useState({}); // { 'yuqing:gallery': true }
  const [toast, setToast] = useState(null);
  const [likes, setLikes] = useState({}); // girlId -> true (no list UI, by design)
  const [favorites, setFavorites] = useState([]); // girlIds, newest first
  const [admirersExtra, setAdmirersExtra] = useState([]); // reciprocal favorites
  const [chatUnlocked, setChatUnlocked] = useState(seedChatUnlocked); // girlId -> true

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

  const toggleLike = useCallback((girlId) => {
    setLikes((l) => ({ ...l, [girlId]: !l[girlId] }));
  }, []);

  const addFavorite = useCallback((girlId) => {
    setFavorites((f) => (f.includes(girlId) ? f : [girlId, ...f]));
  }, []);

  const removeFavorite = useCallback((girlId) => {
    setFavorites((f) => f.filter((id) => id !== girlId));
    setAdmirersExtra((a) => a.filter((id) => id !== girlId));
  }, []);

  const addAdmirer = useCallback((girlId) => {
    setAdmirersExtra((a) => (a.includes(girlId) ? a : [girlId, ...a]));
  }, []);

  // One-time paid unlock to open a conversation; free forever after.
  const unlockChat = useCallback((girlId) => {
    setCredits((c) => c - CHAT_UNLOCK_PRICE);
    setChatUnlocked((u) => ({ ...u, [girlId]: true }));
  }, []);

  const markChatUnlocked = useCallback((girlId) => {
    setChatUnlocked((u) => (u[girlId] ? u : { ...u, [girlId]: true }));
  }, []);

  const value = useMemo(
    () => ({
      lang, setLang, credits, unlocked, unlock, topUp, t, toast, showToast,
      likes, toggleLike, favorites, addFavorite, removeFavorite, admirersExtra, addAdmirer,
      chatUnlocked, unlockChat, markChatUnlocked, chatUnlockPrice: CHAT_UNLOCK_PRICE,
    }),
    [lang, credits, unlocked, unlock, topUp, t, toast, showToast,
      likes, toggleLike, favorites, addFavorite, removeFavorite, admirersExtra, addAdmirer,
      chatUnlocked, unlockChat, markChatUnlocked]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
