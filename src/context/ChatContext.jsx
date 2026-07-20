import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { initialThreads } from '../data/chats.js';
import { getGirl, cityName } from '../data/girls.js';
import { matchQA } from '../data/qa.js';

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const [threads, setThreads] = useState(initialThreads);
  const [typingFor, setTypingFor] = useState(null); // girlId currently "typing"
  const replyIdx = useRef({});

  const markRead = useCallback((girlId) => {
    setThreads((ts) => ts.map((th) => (th.girlId === girlId ? { ...th, unread: 0 } : th)));
  }, []);

  const ensureThread = useCallback((girlId) => {
    setThreads((ts) =>
      ts.some((th) => th.girlId === girlId) ? ts : [{ girlId, unread: 0, messages: [] }, ...ts]
    );
  }, []);

  const sendMessage = useCallback((girlId, text) => {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setThreads((ts) => {
      const exists = ts.some((th) => th.girlId === girlId);
      const base = exists ? ts : [{ girlId, unread: 0, messages: [] }, ...ts];
      return base.map((th) =>
        th.girlId === girlId
          ? { ...th, messages: [...th.messages, { from: 'me', time, text: { en: text, zh: text } }] }
          : th
      );
    });

    // Fake auto-reply: typing indicator, then a canned message.
    const girl = getGirl(girlId);
    if (!girl) return;
    const delay = 1200 + Math.random() * 1500;
    setTimeout(() => setTypingFor(girlId), delay);
    setTimeout(() => {
      setTypingFor((cur) => (cur === girlId ? null : cur));
      // Preset Q&A first; fall back to the girl's own canned replies.
      const qa = matchQA(text);
      let reply;
      if (qa) {
        reply = {
          en: qa.a.en.replace('{city}', cityName(girl.city, 'en')),
          zh: qa.a.zh.replace('{city}', cityName(girl.city, 'zh')),
        };
      } else {
        const i = replyIdx.current[girlId] || 0;
        replyIdx.current[girlId] = i + 1;
        reply = {
          en: girl.replies.en[i % girl.replies.en.length],
          zh: girl.replies.zh[i % girl.replies.zh.length],
        };
      }
      const rNow = new Date();
      const rTime = `${String(rNow.getHours()).padStart(2, '0')}:${String(rNow.getMinutes()).padStart(2, '0')}`;
      setThreads((ts) =>
        ts.map((th) =>
          th.girlId === girlId
            ? { ...th, messages: [...th.messages, { from: 'her', time: rTime, text: reply }] }
            : th
        )
      );
    }, delay + 1600 + Math.random() * 1200);
  }, []);

  const totalUnread = useMemo(() => threads.reduce((s, th) => s + th.unread, 0), [threads]);

  const value = useMemo(
    () => ({ threads, sendMessage, markRead, ensureThread, typingFor, totalUnread }),
    [threads, sendMessage, markRead, ensureThread, typingFor, totalUnread]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  return useContext(ChatContext);
}
