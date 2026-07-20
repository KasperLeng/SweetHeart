import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { useChat } from '../context/ChatContext.jsx';
import { getGirl } from '../data/girls.js';
import Header from '../components/Header.jsx';
import GirlPhoto from '../components/GirlPhoto.jsx';
import ChatUnlockModal from '../components/ChatUnlockModal.jsx';
import { VerifiedIcon, LockIcon } from '../components/Icons.jsx';

export default function ChatList() {
  const { t, lang, chatUnlocked } = useApp();
  const { threads } = useChat();
  const navigate = useNavigate();
  const [unlockGirl, setUnlockGirl] = useState(null);

  return (
    <div className="page with-nav">
      <Header />
      <div className="section-title" style={{ paddingTop: 6 }}>
        <h2>{t('chats')}</h2>
        <span className="count">{threads.length}</span>
      </div>
      <div className="chat-list">
        {threads.map((th) => {
          const girl = getGirl(th.girlId);
          if (!girl) return null;
          const last = th.messages[th.messages.length - 1];
          const locked = !chatUnlocked[th.girlId];

          const inner = (
            <>
              <div className={`chat-avatar ${locked ? 'blurred' : ''}`}>
                <GirlPhoto girl={girl} file="avatar.jpg" initialSize={22} />
                {girl.online && !locked && <span className="online-dot avatar-dot" />}
                {locked && (
                  <span className="avatar-lock">
                    <LockIcon size={15} color="#fff" />
                  </span>
                )}
              </div>
              <div className="chat-mid">
                <div className="chat-name">
                  {lang === 'en' ? girl.name : girl.nameZh}
                  {girl.verified && <VerifiedIcon size={13} />}
                </div>
                {locked ? (
                  <div className="chat-preview locked-preview">
                    <span className="preview-blur">{last ? last.text[lang] : '…'}</span>
                  </div>
                ) : (
                  <div className="chat-preview">
                    {last ? `${last.from === 'me' ? (lang === 'en' ? 'You: ' : '我：') : ''}${last.text[lang]}` : '…'}
                  </div>
                )}
              </div>
              <div className="chat-right">
                <span className="chat-time">{last?.time || ''}</span>
                {locked ? (
                  <span className="chat-lock-tag">
                    <LockIcon size={11} color="#fff" />
                  </span>
                ) : (
                  th.unread > 0 && <span className="chat-unread">{th.unread}</span>
                )}
              </div>
            </>
          );

          return locked ? (
            <button key={th.girlId} className="chat-item" onClick={() => setUnlockGirl(girl)}>
              {inner}
            </button>
          ) : (
            <Link key={th.girlId} to={`/chat/${th.girlId}`} className="chat-item">
              {inner}
            </Link>
          );
        })}
      </div>

      {unlockGirl && (
        <ChatUnlockModal
          girl={unlockGirl}
          onClose={() => setUnlockGirl(null)}
          onUnlocked={() => {
            const id = unlockGirl.id;
            setUnlockGirl(null);
            navigate(`/chat/${id}`);
          }}
        />
      )}
    </div>
  );
}
