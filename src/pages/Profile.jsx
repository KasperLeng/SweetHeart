import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { useChat } from '../context/ChatContext.jsx';
import { getGirl, PHOTO_RATIOS, cityName } from '../data/girls.js';
import GirlPhoto from '../components/GirlPhoto.jsx';
import UnlockModal from '../components/UnlockModal.jsx';
import ChatUnlockModal from '../components/ChatUnlockModal.jsx';
import {
  BackIcon,
  VerifiedIcon,
  PinIcon,
  LockIcon,
  UnlockedIcon,
  PlayIcon,
  CameraIcon,
  FilmIcon,
  ShieldIcon,
  ChatIcon,
  HeartSmallIcon,
  StarIcon,
} from '../components/Icons.jsx';
import { OnlineTag } from '../components/GirlCard.jsx';

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, lang, unlocked, showToast, likes, toggleLike, favorites, addFavorite, removeFavorite, addAdmirer, chatUnlocked } = useApp();
  const { ensureThread } = useChat();
  const girl = getGirl(id);
  const [modal, setModal] = useState(null); // 'gallery' | 'videos' | null
  const [showVerified, setShowVerified] = useState(false);
  const [viewer, setViewer] = useState(null); // { files: string[], index: number } | null
  const [showChatUnlock, setShowChatUnlock] = useState(false);

  if (!girl) return null;

  const name = lang === 'en' ? girl.name : girl.nameZh;
  const galleryOpen = unlocked[`${girl.id}:gallery`];
  const videosOpen = unlocked[`${girl.id}:videos`];

  // Albums only show photos that actually exist — no empty placeholder frames.
  // The avatar is shown as the first photo of the public album.
  const publicFiles = useExistingPhotos(girl, PUBLIC_CANDIDATES);
  const lockedFiles = useExistingPhotos(girl, LOCKED_CANDIDATES);

  const openChat = () => {
    ensureThread(girl.id);
    navigate(`/chat/${girl.id}`);
  };

  const sayHi = () => {
    // First-time chats cost credits to unlock; free once unlocked.
    if (chatUnlocked[girl.id]) {
      openChat();
    } else {
      setShowChatUnlock(true);
    }
  };

  const liked = Boolean(likes[girl.id]);
  const isFav = favorites.includes(girl.id);
  const favRef = React.useRef(favorites);
  favRef.current = favorites;

  const onLike = () => {
    toggleLike(girl.id);
    if (!liked) showToast(t('likedToast'));
  };

  const onFav = () => {
    if (isFav) {
      removeFavorite(girl.id);
      showToast(t('favRemovedToast'));
    } else {
      addFavorite(girl.id);
      showToast(t('favAddedToast'));
      // Fake reciprocity: a few seconds later she favorites you back
      setTimeout(() => {
        if (favRef.current.includes(girl.id)) {
          addAdmirer(girl.id);
          showToast(t('sheFavToast', { name }));
        }
      }, 3500);
    }
  };

  return (
    <div className="page">
      {/* Hero */}
      <div className="profile-hero">
        <GirlPhoto girl={girl} file="avatar.jpg" initialSize={96} />
        <div className="hero-top">
          <button className="hero-btn" onClick={() => navigate(-1)}>
            <BackIcon />
          </button>
          <div className="hero-top-right">
            <button className={`hero-btn ${liked ? 'is-liked burst' : ''}`} onClick={onLike}>
              <HeartSmallIcon size={19} color={liked ? '#d6416f' : '#38222c'} filled={liked} />
            </button>
            <button className={`hero-btn ${isFav ? 'is-faved burst' : ''}`} onClick={onFav}>
              <StarIcon size={19} color={isFav ? '#e8a13c' : '#38222c'} filled={isFav} />
            </button>
          </div>
        </div>
        <div className="hero-info">
          <h1>
            {name}, {girl.age}
            {girl.verified && <VerifiedIcon size={22} />}
          </h1>
          <div className="hero-meta">
            <PinIcon size={14} /> {cityName(girl.city, lang)} · {girl.job[lang]} · {girl.height} {t('heightCm')}
          </div>
          <div className="hero-badges">
            <span className="hero-status">
              {girl.online ? (
                <>
                  <span className="online-dot" /> {t('online')}
                </>
              ) : (
                t('activeAgo', { t: girl.lastActive })
              )}
            </span>
            <button className="hero-status verified-pill" onClick={() => setShowVerified(true)}>
              <span className="vp-play">
                <PlayIcon size={9} />
              </span>
              {t('verifiedVideo')}
            </button>
          </div>
        </div>
      </div>

      <div className="profile-body">
        {/* About */}
        <section className="p-section">
          <h3>{t('about')}</h3>
          <p className="bio-text">{girl.bio[lang]}</p>
        </section>

        {/* Interests */}
        <section className="p-section">
          <h3>{t('interests')}</h3>
          <div className="chip-row">
            {girl.interests.map((it) => (
              <span key={it.en} className="chip">
                {it[lang]}
              </span>
            ))}
          </div>
        </section>

        {/* Public photos — only real files, section hidden when there are none */}
        {publicFiles && publicFiles.length > 0 && (
        <section className="p-section">
          <h3>
            <CameraIcon size={17} color="#c2857a" /> {t('publicPhotos')}
            <span className="sec-count">
              {publicFiles.length} {t('photos')}
            </span>
          </h3>
          <div className="photo-grid">
            {publicFiles.map((file, i) => (
              <button
                key={file}
                className="photo-cell"
                style={{ aspectRatio: PHOTO_RATIOS[i % PHOTO_RATIOS.length] }}
                onClick={() => setViewer({ files: publicFiles, index: i })}
              >
                <GirlPhoto girl={girl} file={file} initialSize={26} />
              </button>
            ))}
          </div>
        </section>
        )}

        {/* Locked gallery — only real files, section hidden when there are none */}
        {lockedFiles && lockedFiles.length > 0 && (
        <div className="locked-section">
          <div className="locked-head">
            <h3>
              <span className="lock-ico">
                <LockIcon size={17} />
              </span>
              {t('lockedGallery')}
              <span className="sec-count">
                {lockedFiles.length} {t('photos')}
              </span>
            </h3>
            {galleryOpen ? (
              <span className="unlocked-tag">
                <UnlockedIcon /> {t('unlocked')}
              </span>
            ) : (
              <button className="unlock-btn" onClick={() => setModal('gallery')}>
                <LockIcon size={13} color="#fff" /> {t('unlock')} · {girl.galleryPrice}
              </button>
            )}
          </div>
          <div className="locked-grid">
            {lockedFiles.map((file, i) => (
              <button
                key={file}
                className={`locked-cell ${galleryOpen ? 'reveal' : 'is-locked'}`}
                onClick={() => galleryOpen && setViewer({ files: lockedFiles, index: i })}
              >
                <GirlPhoto girl={girl} file={file} initialSize={30} />
                {!galleryOpen && (
                  <span
                    className="locked-veil"
                    onClick={(e) => {
                      e.stopPropagation();
                      setModal('gallery');
                    }}
                  >
                    <LockIcon size={22} color="#fff" />
                    <span className="veil-label">{t('locked')}</span>
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        )}

        {/* Locked videos (hidden when the girl has none) */}
        {girl.lockedVideos > 0 && (
        <div className="locked-section">
          <div className="locked-head">
            <h3>
              <span className="lock-ico">
                <FilmIcon size={17} />
              </span>
              {t('lockedVideos')}
              <span className="sec-count">
                {girl.lockedVideos} {t('videos')}
              </span>
            </h3>
            {videosOpen ? (
              <span className="unlocked-tag">
                <UnlockedIcon /> {t('unlocked')}
              </span>
            ) : (
              <button className="unlock-btn" onClick={() => setModal('videos')}>
                <LockIcon size={13} color="#fff" /> {t('unlock')} · {girl.videoPrice}
              </button>
            )}
          </div>
          <div className="locked-grid">
            {Array.from({ length: girl.lockedVideos }, (_, i) => (
              <VideoTile
                key={i}
                girl={girl}
                file={`video${i + 1}.mp4`}
                caption={`${t('lockedVideos')} ${i + 1}`}
                locked={!videosOpen}
                onLockedClick={() => setModal('videos')}
              />
            ))}
          </div>
        </div>
        )}

        {/* Verified video */}
        <div className="locked-section">
          <div className="locked-head">
            <h3>
              <span className="lock-ico" style={{ color: '#2e9e6b' }}>
                <ShieldIcon size={17} />
              </span>
              {t('verifiedVideo')}
            </h3>
          </div>
          <div className="verified-video-note">
            <ShieldIcon size={14} /> {t('verifiedVideoNote')}
          </div>
          <div className="locked-grid">
            <VideoTile girl={girl} file="verified.mp4" caption={t('verifiedBadgeLong')} locked={false} />
          </div>
        </div>

        {/* Say hi CTA */}
        <div className="profile-cta">
          <button className="sayhi-btn" onClick={sayHi}>
            <ChatIcon active={false} /> {t('sayHi')} — {name} ♥
          </button>
        </div>
      </div>

      {modal && <UnlockModal girl={girl} type={modal} onClose={() => setModal(null)} />}
      {showVerified && <VerifiedVideoModal girl={girl} onClose={() => setShowVerified(false)} />}
      {viewer && <Lightbox girl={girl} viewer={viewer} setViewer={setViewer} />}
      {showChatUnlock && (
        <ChatUnlockModal
          girl={girl}
          onClose={() => setShowChatUnlock(false)}
          onUnlocked={() => {
            setShowChatUnlock(false);
            openChat();
          }}
        />
      )}
    </div>
  );
}

// Candidate file names probed for each girl (gaps in numbering are fine)
const PUBLIC_CANDIDATES = ['avatar.jpg', ...Array.from({ length: 10 }, (_, i) => `photo${i + 1}.jpg`)];
const LOCKED_CANDIDATES = Array.from({ length: 10 }, (_, i) => `locked${i + 1}.jpg`);

// Returns only the files that actually exist in /public/girls/<id>/ (null while probing).
// The dev server answers missing paths with the SPA's index.html, hence the content-type check.
function useExistingPhotos(girl, candidates) {
  const [existing, setExisting] = useState(null);
  React.useEffect(() => {
    let alive = true;
    Promise.all(
      candidates.map((f) =>
        fetch(`${import.meta.env.BASE_URL}girls/${girl.id}/${f}`, { method: 'HEAD' })
          .then((r) => {
            const ct = r.headers.get('content-type') || '';
            return r.ok && !ct.includes('text/html') ? f : null;
          })
          .catch(() => null)
      )
    ).then((list) => {
      if (alive) setExisting(list.filter(Boolean));
    });
    return () => {
      alive = false;
    };
  }, [girl.id, candidates]);
  return existing;
}

// Fullscreen photo viewer with prev/next, counter and swipe support
function Lightbox({ girl, viewer, setViewer }) {
  const { files, index } = viewer;
  const touchX = React.useRef(null);

  const go = (dir) => {
    const next = (index + dir + files.length) % files.length;
    setViewer({ files, index: next });
  };

  return (
    <div className="lightbox" onClick={() => setViewer(null)}>
      <div className="lb-head" onClick={(e) => e.stopPropagation()}>
        <span className="lb-count">
          {index + 1} / {files.length}
        </span>
        <button className="lb-close" onClick={() => setViewer(null)}>
          ✕
        </button>
      </div>
      <div
        className="lb-body"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <GirlPhoto key={files[index]} girl={girl} file={files[index]} initialSize={64} />
        {files.length > 1 && (
          <>
            <button className="lb-nav prev" onClick={() => go(-1)}>
              <BackIcon color="#fff" />
            </button>
            <button className="lb-nav next" onClick={() => go(1)}>
              <BackIcon color="#fff" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// Fullscreen player for the free verification video
function VerifiedVideoModal({ girl, onClose }) {
  const { t } = useApp();
  const [missing, setMissing] = useState(false);
  const src = `${import.meta.env.BASE_URL}girls/${girl.id}/verified.mp4`;
  const [c1, c2] = girl.gradient;

  return (
    <div className="video-modal" onClick={onClose}>
      <div className="video-modal-inner" onClick={(e) => e.stopPropagation()}>
        <div className="vm-head">
          <span className="vm-title">
            <ShieldIcon size={15} /> {t('verifiedVideo')} — {girl.name}
          </span>
          <button className="vm-close" onClick={onClose}>
            ✕
          </button>
        </div>
        {missing ? (
          <div
            className="vm-placeholder"
            style={{ background: `linear-gradient(150deg, ${c1}, ${c2})` }}
          >
            <ShieldIcon size={30} color="#fff" />
            <span>{t('videoPlaceholder')}</span>
          </div>
        ) : (
          <video src={src} controls autoPlay playsInline onError={() => setMissing(true)} />
        )}
        <div className="vm-note">
          <ShieldIcon size={13} /> {t('verifiedVideoNote')}
        </div>
      </div>
    </div>
  );
}

// Video slot: plays /public video if present, otherwise a "coming soon" placeholder.
function VideoTile({ girl, file, caption, locked, onLockedClick }) {
  const { t } = useApp();
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const src = `${import.meta.env.BASE_URL}girls/${girl.id}/${file}`;
  const [c1, c2] = girl.gradient;

  // Probe the file up-front so a missing video shows "coming soon" right away.
  // (The dev server answers missing paths with the SPA's index.html, hence the content-type check.)
  React.useEffect(() => {
    let alive = true;
    fetch(src, { method: 'HEAD' })
      .then((r) => {
        const ct = r.headers.get('content-type') || '';
        if (alive && (!r.ok || ct.includes('text/html'))) setMissing(true);
      })
      .catch(() => alive && setMissing(true));
    return () => {
      alive = false;
    };
  }, [src]);

  if (locked) {
    return (
      <div className="locked-cell video-tile is-locked">
        <div className="photo-ph" style={{ background: `linear-gradient(150deg, ${c1}, ${c2})` }}>
          <span className="ph-initial" style={{ fontSize: 30 }}>
            {girl.name[0]}
          </span>
        </div>
        <button className="locked-veil" onClick={onLockedClick}>
          <LockIcon size={22} color="#fff" />
          <span className="veil-label">{t('locked')}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="locked-cell video-tile reveal">
      {playing && !missing ? (
        <video src={src} controls autoPlay playsInline onError={() => setMissing(true)} />
      ) : (
        <>
          <div
            className="photo-ph"
            style={{
              background: missing
                ? `linear-gradient(150deg, #4a2333, #2a141d)`
                : `linear-gradient(150deg, ${c1}, ${c2})`,
              position: 'absolute',
              inset: 0,
            }}
          >
            {missing && (
              <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, fontWeight: 600 }}>
                {t('videoPlaceholder')}
              </span>
            )}
          </div>
          {!missing && (
            <button className="play-btn" onClick={() => setPlaying(true)}>
              <PlayIcon size={22} />
            </button>
          )}
        </>
      )}
      <span className="video-caption">{caption}</span>
    </div>
  );
}
