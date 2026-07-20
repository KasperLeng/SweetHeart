import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { ChatIcon, CoinIcon, SparkIcon } from './Icons.jsx';

// Bottom-sheet flow to unlock a conversation (flat price). Free forever after.
export default function ChatUnlockModal({ girl, onClose, onUnlocked }) {
  const { t, lang, credits, unlockChat, topUp, showToast, chatUnlockPrice } = useApp();
  const [bursting, setBursting] = useState(false);

  const price = chatUnlockPrice;
  const enough = credits >= price;
  const name = lang === 'en' ? girl.name : girl.nameZh;

  const confirm = () => {
    if (bursting) return;
    setBursting(true);
    setTimeout(() => {
      unlockChat(girl.id);
      showToast(t('chatUnlockedToast'));
      onUnlocked?.();
    }, 420);
  };

  const fakeTopUp = () => {
    topUp(1000);
    showToast(`🪙 ${t('topUpSuccess', { n: 1000 })}`);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className={`modal-sheet ${bursting ? 'burst' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-ico">
          <ChatIcon active={false} />
        </div>
        <h3>{t('unlockChatTitle')}</h3>
        <p className="modal-desc">{t('unlockChatDesc', { name })}</p>

        <div className="modal-price-box">
          <div className="price-row">
            <span>{t('price')}</span>
            <span className="val rose">
              <CoinIcon /> {price} {t('credits')}
            </span>
          </div>
          <div className="price-row">
            <span>{t('yourBalance')}</span>
            <span className={`val ${enough ? '' : 'insufficient'}`}>
              <CoinIcon /> {credits} {t('credits')}
            </span>
          </div>
        </div>

        <div className="modal-actions">
          {enough ? (
            <button className="btn-primary" onClick={confirm}>
              <SparkIcon /> {t('unlockChatConfirm')} · {price}
            </button>
          ) : (
            <>
              <p className="modal-desc" style={{ color: '#c0392b', fontWeight: 600 }}>
                {t('insufficient')} — {t('insufficientDesc')}
              </p>
              <button className="btn-primary" onClick={fakeTopUp}>
                <CoinIcon /> {t('getCredits')} +1000
              </button>
            </>
          )}
          <button className="btn-ghost" onClick={onClose}>
            {t('cancel')}
          </button>
        </div>
      </div>
    </div>
  );
}
