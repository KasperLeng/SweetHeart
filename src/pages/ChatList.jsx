import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { useChat } from '../context/ChatContext.jsx';
import { getGirl } from '../data/girls.js';
import Header from '../components/Header.jsx';
import GirlPhoto from '../components/GirlPhoto.jsx';
import { VerifiedIcon } from '../components/Icons.jsx';

export default function ChatList() {
  const { t, lang } = useApp();
  const { threads } = useChat();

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
          return (
            <Link key={th.girlId} to={`/chat/${th.girlId}`} className="chat-item">
              <div className="chat-avatar">
                <GirlPhoto girl={girl} file="avatar.jpg" initialSize={22} />
                {girl.online && <span className="online-dot avatar-dot" />}
              </div>
              <div className="chat-mid">
                <div className="chat-name">
                  {lang === 'en' ? girl.name : girl.nameZh}
                  {girl.verified && <VerifiedIcon size={13} />}
                </div>
                <div className="chat-preview">
                  {last ? `${last.from === 'me' ? (lang === 'en' ? 'You: ' : '我：') : ''}${last.text[lang]}` : '…'}
                </div>
              </div>
              <div className="chat-right">
                <span className="chat-time">{last?.time || ''}</span>
                {th.unread > 0 && <span className="chat-unread">{th.unread}</span>}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
