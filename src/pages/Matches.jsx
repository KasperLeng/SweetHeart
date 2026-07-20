import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { matchData, MATCH_CATEGORIES } from '../data/matches.js';
import { getGirl, cityName } from '../data/girls.js';
import Header from '../components/Header.jsx';
import GirlPhoto from '../components/GirlPhoto.jsx';
import {
  HeartSmallIcon,
  StarIcon,
  EyeIcon,
  EyeArrowIcon,
  VerifiedIcon,
  PinIcon,
  BackIcon,
  ChevronIcon,
} from '../components/Icons.jsx';

const CATEGORY_ICONS = {
  admirers: (props) => <HeartSmallIcon filled {...props} />,
  favorites: StarIcon,
  visitors: EyeIcon,
  viewed: EyeArrowIcon,
};

const DYN_TIME = { en: 'Just now', zh: '刚刚' };

// Mock lists merged with the user's live favorites / reciprocal admirers
function useMatchList() {
  const { favorites, admirersExtra } = useApp();
  return (key) => {
    const base = matchData[key];
    if (key === 'favorites') {
      return [
        ...favorites.map((girlId) => ({ girlId, time: DYN_TIME })),
        ...base.filter((e) => !favorites.includes(e.girlId)),
      ];
    }
    if (key === 'admirers') {
      return [
        ...admirersExtra.map((girlId) => ({ girlId, time: DYN_TIME })),
        ...base.filter((e) => !admirersExtra.includes(e.girlId)),
      ];
    }
    return base;
  };
}

// /matches — four category cards
export default function Matches() {
  const { t } = useApp();
  const getList = useMatchList();
  return (
    <div className="page with-nav">
      <Header />
      <div className="section-title" style={{ paddingTop: 6 }}>
        <h2>{t('matches')}</h2>
      </div>
      <div className="match-cat-grid">
        {MATCH_CATEGORIES.map(({ key, titleKey, descKey }) => {
          const Icon = CATEGORY_ICONS[key];
          const list = getList(key);
          return (
            <Link key={key} to={`/matches/${key}`} className="match-cat-card">
              <div className="mc-top">
                <span className="mc-ico">
                  <Icon size={18} />
                </span>
                <span className="mc-count">{list.length}</span>
              </div>
              <div className="mc-name">{t(titleKey)}</div>
              <div className="mc-desc">{t(descKey)}</div>
              <div className="mc-avatars">
                {list.slice(0, 3).map(({ girlId }) => {
                  const girl = getGirl(girlId);
                  return (
                    <span key={girlId} className="mc-avatar">
                      <GirlPhoto girl={girl} file="avatar.jpg" initialSize={13} />
                    </span>
                  );
                })}
                {list.length > 3 && <span className="mc-avatar more">+{list.length - 3}</span>}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

// /matches/:category — standalone list page
export function MatchList() {
  const { category } = useParams();
  const navigate = useNavigate();
  const { t, lang } = useApp();

  const getList = useMatchList();
  const meta = MATCH_CATEGORIES.find((c) => c.key === category);
  const list = meta ? getList(category) : [];
  if (!meta) return null;
  const Icon = CATEGORY_ICONS[category];

  return (
    <div className="page with-nav">
      <div className="subpage-head">
        <button className="hero-btn flat" onClick={() => navigate(-1)}>
          <BackIcon />
        </button>
        <div>
          <h2 className="subpage-title">
            <span className="mc-ico small">
              <Icon size={15} />
            </span>
            {t(meta.titleKey)}
          </h2>
          <p className="subpage-sub">
            {t(meta.descKey)} · {t('membersCount', { n: list.length })}
          </p>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="empty-state">
          <div className="big">💌</div>
          <p>{t('emptyMatches')}</p>
        </div>
      ) : (
        <div className="match-list">
          {list.map(({ girlId, time }) => {
            const girl = getGirl(girlId);
            if (!girl) return null;
            return (
              <Link key={girlId} to={`/girl/${girl.id}`} className="match-row">
                <div className="chat-avatar">
                  <GirlPhoto girl={girl} file="avatar.jpg" initialSize={22} />
                  {girl.online && <span className="online-dot avatar-dot" />}
                </div>
                <div className="chat-mid">
                  <div className="chat-name">
                    {lang === 'en' ? girl.name : girl.nameZh}, {girl.age}
                    {girl.verified && <VerifiedIcon size={13} />}
                  </div>
                  <div className="chat-preview">
                    <PinIcon size={11} /> {cityName(girl.city, lang)} · {time[lang]}
                  </div>
                </div>
                <ChevronIcon />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
