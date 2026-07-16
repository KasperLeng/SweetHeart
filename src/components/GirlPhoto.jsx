import React, { useState } from 'react';

// Tries to load /girls/<girlId>/<file> from /public.
// If the file doesn't exist yet, renders an elegant gradient placeholder
// so the whole app works before real photos are added.
export default function GirlPhoto({ girl, file, alt, initialSize = 42, className = '' }) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}girls/${girl.id}/${file}`;

  if (failed) {
    const [c1, c2] = girl.gradient;
    return (
      <div
        className={`photo-ph ${className}`}
        style={{ background: `linear-gradient(150deg, ${c1} 0%, ${c2} 100%)` }}
      >
        <span className="ph-initial" style={{ fontSize: initialSize }}>
          {girl.name[0]}
        </span>
        <svg className="ph-heart" viewBox="0 0 100 100" fill="#fff">
          <path d="M50 86C33 73.5 15 58.7 15 40.5 15 29 24 20 35 20c6 0 11.5 2.7 15 7.4C53.5 22.7 59 20 65 20c11 0 20 9 20 20.5C85 58.7 67 73.5 50 86z" />
        </svg>
      </div>
    );
  }

  return (
    <img
      className={`real ${className}`}
      src={src}
      alt={alt || girl.name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
