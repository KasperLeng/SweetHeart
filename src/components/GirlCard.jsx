import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import GirlPhoto from './GirlPhoto.jsx';
import { VerifiedIcon, PinIcon } from './Icons.jsx';
import { cityName } from '../data/girls.js';

export function OnlineTag({ girl }) {
  const { t } = useApp();
  return girl.online ? (
    <span className="online-tag">
      <span className="online-dot" /> {t('online')}
    </span>
  ) : (
    <span className="online-tag away">
      <span className="online-dot" /> {t('activeAgo', { t: girl.lastActive })}
    </span>
  );
}

export default function GirlCard({ girl }) {
  const { lang } = useApp();
  return (
    <Link to={`/girl/${girl.id}`} className="girl-card">
      <GirlPhoto girl={girl} file="avatar.jpg" initialSize={44} />
      <OnlineTag girl={girl} />
      <div className="gc-overlay">
        <div className="gc-name">
          {lang === 'en' ? girl.name : girl.nameZh}, {girl.age}
          {girl.verified && <VerifiedIcon size={14} />}
        </div>
        <div className="gc-meta">
          <PinIcon /> {cityName(girl.city, lang)}
        </div>
      </div>
    </Link>
  );
}

export function FeaturedCard({ girl }) {
  const { lang, t } = useApp();
  return (
    <Link to={`/girl/${girl.id}`} className="featured-card">
      <GirlPhoto girl={girl} file="avatar.jpg" initialSize={64} />
      <span className="featured-badge">★ {t('featured').split(' ')[0]}</span>
      <div className="featured-overlay">
        <div className="fc-name">
          {lang === 'en' ? girl.name : girl.nameZh}, {girl.age}
          {girl.verified && <VerifiedIcon size={16} />}
        </div>
        <div className="fc-meta">
          <PinIcon /> {cityName(girl.city, lang)}
          {girl.online && (
            <>
              · <span className="online-dot" style={{ boxShadow: 'none' }} /> {t('online')}
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
