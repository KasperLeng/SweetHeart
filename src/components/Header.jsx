import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { HeartLogo, CoinIcon } from './Icons.jsx';

export default function Header() {
  const { lang, setLang, credits, t } = useApp();
  const prev = useRef(credits);
  const [delta, setDelta] = useState(null);

  useEffect(() => {
    if (credits !== prev.current) {
      setDelta({ v: credits - prev.current, id: Date.now() });
      prev.current = credits;
      const timer = setTimeout(() => setDelta(null), 1100);
      return () => clearTimeout(timer);
    }
  }, [credits]);

  return (
    <header className="header">
      <div className="logo">
        <HeartLogo />
        <div>
          <span className="logo-text">{t('appName')}</span>
          <span className="logo-sub">{lang === 'en' ? '甜心网' : 'SweetHeart'}</span>
        </div>
      </div>
      <div className="header-actions">
        <div className="credits-chip">
          <CoinIcon />
          <AnimatedNumber value={credits} />
          {delta && (
            <span key={delta.id} className={`credit-float ${delta.v > 0 ? 'gain' : ''}`}>
              {delta.v > 0 ? `+${delta.v}` : delta.v}
            </span>
          )}
        </div>
        <button className="lang-btn" onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}>
          {lang === 'en' ? '中文' : 'EN'}
        </button>
      </div>
    </header>
  );
}

// Smoothly counts toward the target value (deduct / top-up animation)
export function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(value);
  const raf = useRef();

  useEffect(() => {
    const from = display;
    const diff = value - from;
    if (diff === 0) return;
    const start = performance.now();
    const dur = 650;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + diff * eased));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return <span>{display}</span>;
}
