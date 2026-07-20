import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { useChat } from '../context/ChatContext.jsx';
import { getGirl } from '../data/girls.js';
import { quickQuestions } from '../data/qa.js';
import ChatUnlockModal from '../components/ChatUnlockModal.jsx';
import GirlPhoto from '../components/GirlPhoto.jsx';
import { BackIcon, VerifiedIcon, SendIcon } from '../components/Icons.jsx';

export default function ChatWindow() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, lang, chatUnlocked } = useApp();
  const { threads, sendMessage, markRead, ensureThread, typingFor } = useChat();
  const [draft, setDraft] = useState('');
  const bodyRef = useRef(null);

  const girl = getGirl(id);
  const thread = threads.find((th) => th.girlId === id);
  const typing = typingFor === id;
  const locked = !chatUnlocked[id];

  useEffect(() => {
    if (locked) return; // don't reveal messages until unlocked
    ensureThread(id);
    markRead(id);
  }, [id, ensureThread, markRead, locked]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [thread?.messages.length, typing]);

  if (!girl) return null;

  // Safety gate: if this chat was reached while still locked, prompt to unlock.
  if (locked) {
    return (
      <ChatUnlockModal
        girl={girl}
        onClose={() => navigate(-1)}
        onUnlocked={() => {}}
      />
    );
  }

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    sendMessage(id, text);
    setDraft('');
  };

  return (
    <div className="chatw">
      <div className="chatw-head">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <BackIcon />
        </button>
        <Link to={`/girl/${girl.id}`} className="chatw-avatar">
          <GirlPhoto girl={girl} file="avatar.jpg" initialSize={17} />
        </Link>
        <Link to={`/girl/${girl.id}`} style={{ minWidth: 0 }}>
          <div className="chatw-name">
            {lang === 'en' ? girl.name : girl.nameZh}
            {girl.verified && <VerifiedIcon size={14} />}
          </div>
          <div className={`chatw-status ${typing ? 'typing' : girl.online ? '' : 'away'}`}>
            {typing ? t('typing') : girl.online ? t('online') : t('activeAgo', { t: girl.lastActive })}
          </div>
        </Link>
      </div>

      <div className="chatw-body" ref={bodyRef}>
        <span className="day-divider">{t('today')}</span>
        {(thread?.messages || []).map((m, i) => (
          <div key={i} className={`bubble ${m.from}`}>
            {m.text[lang]}
            <span className="bubble-time">{m.time}</span>
          </div>
        ))}
        {typing && (
          <div className="typing-bubble">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      <div className="chatw-bottom">
        <div className="quick-row">
          {quickQuestions.map((qa) => (
            <button key={qa.q.en} className="quick-chip" onClick={() => sendMessage(id, qa.q[lang])}>
              {qa.q[lang]}
            </button>
          ))}
        </div>
        <div className="chatw-input">
          <input
            className="field"
            value={draft}
            placeholder={t('inputPlaceholder')}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send()}
          />
          <button className="send-btn" onClick={send} disabled={!draft.trim()}>
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
