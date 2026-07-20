import React, { useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import { girls, CITIES, CITY_NAMES, cityName } from '../data/girls.js';
import Header from '../components/Header.jsx';
import GirlCard, { FeaturedCard } from '../components/GirlCard.jsx';
import { SearchIcon, HeartsDecor } from '../components/Icons.jsx';

export default function Home() {
  const { t, lang } = useApp();
  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState(null);
  const gridRef = useRef(null);

  const activeCity = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (cityFilter) return cityFilter;
    if (!q) return null;
    // Match either the English name (prefix) or the Chinese name (contains)
    return (
      CITIES.find((c) => c.toLowerCase().startsWith(q) || CITY_NAMES[c].zh.includes(query.trim())) || q
    );
  }, [query, cityFilter]);

  const filtered = useMemo(() => {
    if (!activeCity) return girls;
    return girls.filter((g) => g.city.toLowerCase() === String(activeCity).toLowerCase());
  }, [activeCity]);

  const featured = girls.filter((g) => g.featured);
  const searching = Boolean(activeCity);

  const clear = () => {
    setQuery('');
    setCityFilter(null);
  };

  return (
    <div className="page with-nav">
      <Header />

      <div className="banner">
        <HeartsDecor className="banner-hearts" />
        <h1>{t('bannerTitle')}</h1>
        <p>{t('bannerSub')}</p>
        <button
          className="banner-cta"
          onClick={() => gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        >
          {t('bannerCta')} ♥
        </button>
      </div>

      <div className="search-wrap">
        <SearchIcon />
        <input
          value={query}
          placeholder={t('searchPlaceholder')}
          onChange={(e) => {
            setQuery(e.target.value);
            setCityFilter(null);
          }}
        />
        {searching && (
          <button className="search-clear" onClick={clear}>
            ✕
          </button>
        )}
      </div>

      <div className="city-pills">
        {CITIES.map((c) => (
          <button
            key={c}
            className={`city-pill ${cityFilter === c ? 'active' : ''}`}
            onClick={() => {
              setCityFilter(cityFilter === c ? null : c);
              setQuery('');
            }}
          >
            {cityName(c, lang)}
          </button>
        ))}
      </div>

      {!searching && (
        <>
          <div className="section-title">
            <h2>{t('featured')}</h2>
          </div>
          <div className="featured-row">
            {featured.map((g) => (
              <FeaturedCard key={g.id} girl={g} />
            ))}
          </div>
        </>
      )}

      <div className="section-title" ref={gridRef}>
        <h2>
          {searching
            ? `${t('resultsIn')} ${CITY_NAMES[activeCity] ? cityName(activeCity, lang) : capitalize(String(activeCity))}`
            : t('allGirls')}
        </h2>
        <span className="count">{filtered.length}</span>
      </div>

      {filtered.length > 0 ? (
        <div className="girl-grid">
          {filtered.map((g) => (
            <GirlCard key={g.id} girl={g} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="big">💔</div>
          <p>{t('noResults')}</p>
          <button className="link-btn" onClick={clear}>
            {t('clearSearch')}
          </button>
        </div>
      )}
    </div>
  );
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
