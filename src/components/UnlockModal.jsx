import React, { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { LockIcon, CoinIcon, SparkIcon } from './Icons.jsx';

// Bottom-sheet unlock flow: price + balance -> confirm -> deduct.
// If balance is too low, offers a (fake) instant top-up.
export default function UnlockModal({ girl, type, onClose }) {
  const { t, lang, credits, unlock, topUp, showToast } = useApp();
  const [bursting, setBursting] = useState(false);

  const price = type === 'gallery' ? girl.galleryPrice : girl.videoPrice;
  const enough = credits >= price;
  const name = lang === 'en' ? girl.name : girl.nameZh;

  const confirm = () => {
    if (bursting) return;
    setBursting(true);
    setTimeout(() => {
      unlock(`${girl.id}:${type}`, price);
      showToast(`✨ ${t('unlockSuccess')}`);
      onClose();
    }, 450);
  };

  const fakeTopUp = () => {
    topUp(1000);
    showToast(`🪙 ${t('topUpSuccess', { n: 1000 })}`);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className={`modal-sheet ${bursting ? 'burst' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-ico">
          <LockIcon size={28} />
        </div>
        <h3>{type === 'gallery' ? t('unlockGalleryTitle') : t('unlockVideosTitle')}</h3>
        <p className="modal-desc">{t('unlockDesc', { name })}</p>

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
              <SparkIcon /> {t('confirmUnlock')} · {price}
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
