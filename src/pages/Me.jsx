import React from 'react';
import { useApp } from '../context/AppContext.jsx';
import Header, { AnimatedNumber } from '../components/Header.jsx';
import {
  CoinIcon,
  SparkIcon,
  GlobeIcon,
  BellIcon,
  ShieldIcon,
  HelpIcon,
  ChevronIcon,
} from '../components/Icons.jsx';

export default function Me() {
  const { t, lang, setLang, credits, topUp, showToast } = useApp();

  const fakeTopUp = () => {
    topUp(1000);
    showToast(`🪙 ${t('topUpSuccess', { n: 1000 })}`);
  };

  return (
    <div className="page with-nav">
      <Header />

      <div className="section-title" style={{ paddingTop: 6 }}>
        <h2>{t('myProfile')}</h2>
      </div>

      <div className="me-card">
        <div className="me-avatar">M</div>
        <div>
          <div className="me-name">Michael, 35</div>
          <span className="me-tag">
            <SparkIcon size={11} color="#c9962f" /> {t('premiumMember')}
          </span>
          <div className="me-sub">{lang === 'zh' ? '温哥华' : 'Vancouver'} · {t('memberSince')}</div>
        </div>
      </div>

      <div className="balance-card">
        <div className="balance-label">{t('creditsBalance')}</div>
        <div className="balance-num">
          <CoinIcon className="coin" />
          <AnimatedNumber value={credits} />
        </div>
        <button className="topup-btn" onClick={fakeTopUp}>
          + {t('topUp')}
        </button>
      </div>

      <div className="settings-list">
        <button className="settings-row" onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}>
          <span className="row-ico">
            <GlobeIcon />
          </span>
          {t('language')}
          <span className="row-val">
            {lang === 'en' ? 'English' : '中文'} <ChevronIcon />
          </span>
        </button>
        <button className="settings-row">
          <span className="row-ico">
            <BellIcon />
          </span>
          {t('notifications')}
          <span className="row-val">
            <ChevronIcon />
          </span>
        </button>
        <button className="settings-row">
          <span className="row-ico">
            <ShieldIcon />
          </span>
          {t('privacy')}
          <span className="row-val">
            <ChevronIcon />
          </span>
        </button>
        <button className="settings-row">
          <span className="row-ico">
            <HelpIcon />
          </span>
          {t('help')}
          <span className="row-val">
            <ChevronIcon />
          </span>
        </button>
        <button className="settings-row logout-row">{t('logout')}</button>
      </div>

      <p className="demo-note">{t('demoNote')}</p>
    </div>
  );
}
