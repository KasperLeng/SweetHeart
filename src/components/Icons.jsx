// Inline SVG icon set

export const HeartLogo = ({ className = 'logo-heart' }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none">
    <defs>
      <linearGradient id="hg" x1="0" y1="0" x2="40" y2="40">
        <stop offset="0%" stopColor="#e75a86" />
        <stop offset="100%" stopColor="#b52f59" />
      </linearGradient>
    </defs>
    <path
      d="M20 34.5C13 29.2 5 22.8 5 14.9 5 9.9 8.9 6 13.7 6c2.6 0 5 1.2 6.3 3.2C21.3 7.2 23.7 6 26.3 6 31.1 6 35 9.9 35 14.9c0 7.9-8 14.3-15 19.6z"
      fill="url(#hg)"
    />
    <path
      d="M13 14.2c0-2.3 1.5-3.9 3.3-4.3"
      stroke="#fff"
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.75"
    />
  </svg>
);

export const CoinIcon = ({ className = 'coin' }) => (
  <svg className={className} viewBox="0 0 20 20" fill="none">
    <circle cx="10" cy="10" r="9" fill="#f3c14b" />
    <circle cx="10" cy="10" r="6.6" fill="#e0a72e" />
    <path
      d="M10 6.2l1.05 2.13 2.35.34-1.7 1.66.4 2.34L10 11.57l-2.1 1.1.4-2.34-1.7-1.66 2.35-.34L10 6.2z"
      fill="#fbe6ad"
    />
  </svg>
);

export const VerifiedIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path
      d="M10 1.5l2.1 1.6 2.6-.3 1 2.4 2.4 1-.3 2.6 1.6 2.2-1.6 2.1.3 2.6-2.4 1-1 2.4-2.6-.3-2.1 1.6-2.1-1.6-2.6.3-1-2.4-2.4-1 .3-2.6L.6 11l1.6-2.1-.3-2.6 2.4-1 1-2.4 2.6.3L10 1.5z"
      fill="#3ba0f2"
    />
    <path d="M6.6 10.2l2.2 2.2 4.4-4.6" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

export const SearchIcon = () => (
  <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="#a98d99" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="9" cy="9" r="6.2" />
    <path d="M14 14l4 4" />
  </svg>
);

export const LockIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
    <rect x="4" y="8.6" width="12" height="8.6" rx="2.4" />
    <path d="M6.8 8.6V6.4a3.2 3.2 0 016.4 0v2.2" />
  </svg>
);

export const UnlockedIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M4 10.5l4 4 8-8.5" />
  </svg>
);

export const PlayIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="#c73a68">
    <path d="M6.5 4.3c0-.8.9-1.3 1.6-.9l8.2 5.7c.6.4.6 1.4 0 1.8l-8.2 5.7c-.7.4-1.6-.1-1.6-.9V4.3z" />
  </svg>
);

export const BackIcon = ({ color = '#38222c' }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.5 4L6.5 10l6 6" />
  </svg>
);

export const SendIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="#fff">
    <path d="M2.2 9.1L17 2.6c.8-.35 1.6.45 1.25 1.25L11.75 18.6c-.4.9-1.7.8-1.95-.15l-1.55-5.6a1 1 0 00-.7-.7L1.95 10.6c-.95-.25-1.05-1.1-.15-1.5z" opacity="0.95" />
  </svg>
);

export const HomeIcon = ({ active }) => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill={active ? '#d6416f' : 'none'} stroke={active ? '#d6416f' : '#a98d99'} strokeWidth="1.8" strokeLinejoin="round">
    <path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 01-1.5 1.5h-13A1.5 1.5 0 014 19v-8.5z" />
    <path d="M9.5 20.5v-6h5v6" stroke={active ? '#fff' : '#a98d99'} fill="none" />
  </svg>
);

export const ChatIcon = ({ active }) => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill={active ? '#d6416f' : 'none'} stroke={active ? '#d6416f' : '#a98d99'} strokeWidth="1.8" strokeLinejoin="round">
    <path d="M21 11.5c0 4.1-4 7.5-9 7.5-1.1 0-2.2-.16-3.2-.46L4 20l1.3-3.5C3.9 15.2 3 13.4 3 11.5 3 7.4 7 4 12 4s9 3.4 9 7.5z" />
  </svg>
);

export const UserIcon = ({ active }) => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke={active ? '#d6416f' : '#a98d99'} strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="8" r="4" fill={active ? '#d6416f' : 'none'} />
    <path d="M4.5 20c1.3-3.2 4.1-5 7.5-5s6.2 1.8 7.5 5" />
  </svg>
);

export const SparkIcon = ({ size = 15, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill={color}>
    <path d="M10 1.5l1.9 5.6 5.6 1.9-5.6 1.9L10 16.5 8.1 10.9 2.5 9l5.6-1.9L10 1.5z" />
  </svg>
);

export const HeartsDecor = ({ className }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none">
    <path d="M60 96c-18-13.7-38-30-38-50 0-12.7 9.9-22.5 22-22.5 6.6 0 12.6 3 16 8.1 3.4-5.1 9.4-8.1 16-8.1 12.1 0 22 9.8 22 22.5 0 20-20 36.3-38 50z" fill="#d6416f" opacity="0.55" />
    <path d="M26 40c-8-6-16-13.4-16-22 0-5.5 4.3-9.8 9.5-9.8 2.9 0 5.5 1.3 6.5 3.5 1-2.2 3.6-3.5 6.5-3.5C37.7 8.2 42 12.5 42 18c0 8.6-8 16-16 22z" fill="#c2857a" opacity="0.5" />
  </svg>
);

export const CameraIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.7" strokeLinejoin="round">
    <rect x="2" y="5.5" width="16" height="11" rx="2.5" />
    <circle cx="10" cy="11" r="3.2" />
    <path d="M7 5.5L8.4 3h3.2L13 5.5" />
  </svg>
);

export const FilmIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.7" strokeLinejoin="round">
    <rect x="2.5" y="4" width="15" height="12" rx="2" />
    <path d="M2.5 8h15M6.5 4v12M13.5 4v12" opacity="0.7" />
  </svg>
);

export const ShieldIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.7" strokeLinejoin="round">
    <path d="M10 2l6.5 2.4v5.1c0 4.2-2.8 6.9-6.5 8.5-3.7-1.6-6.5-4.3-6.5-8.5V4.4L10 2z" />
    <path d="M7.2 10l2 2 3.6-3.8" strokeLinecap="round" />
  </svg>
);

export const BellIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 2.5c-3 0-5 2.3-5 5.2 0 4.3-1.7 5.3-1.7 5.3h13.4S15 12 15 7.7c0-2.9-2-5.2-5-5.2z" />
    <path d="M8.3 16.5a1.9 1.9 0 003.4 0" />
  </svg>
);

export const GlobeIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.6">
    <circle cx="10" cy="10" r="7.5" />
    <path d="M2.5 10h15M10 2.5c2.2 2 3.2 4.6 3.2 7.5S12.2 15.5 10 17.5c-2.2-2-3.2-4.6-3.2-7.5S7.8 4.5 10 2.5z" />
  </svg>
);

export const HelpIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round">
    <circle cx="10" cy="10" r="7.5" />
    <path d="M7.8 7.7A2.3 2.3 0 0110 5.9c1.3 0 2.3.9 2.3 2 0 1.4-1.4 1.7-2.3 2.6v.8" />
    <circle cx="10" cy="14" r="0.4" fill={color} />
  </svg>
);

export const ChevronIcon = () => (
  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="#a98d99" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7.5 4.5L13 10l-5.5 5.5" />
  </svg>
);

export const HeartNavIcon = ({ active }) => (
  <svg width="23" height="23" viewBox="0 0 24 24" fill={active ? '#d6416f' : 'none'} stroke={active ? '#d6416f' : '#a98d99'} strokeWidth="1.8" strokeLinejoin="round">
    <path d="M12 20.5C7.8 17.3 3 13.5 3 8.8 3 5.9 5.3 3.6 8.1 3.6c1.6 0 3 .7 3.9 1.9.9-1.2 2.3-1.9 3.9-1.9 2.8 0 5.1 2.3 5.1 5.2 0 4.7-4.8 8.5-9 11.7z" />
  </svg>
);

export const HeartSmallIcon = ({ size = 16, color = 'currentColor', filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill={filled ? color : 'none'} stroke={color} strokeWidth="1.7" strokeLinejoin="round">
    <path d="M10 17c-3.4-2.6-7-5.6-7-9.3C3 5.4 4.8 3.6 7 3.6c1.2 0 2.3.6 3 1.5.7-.9 1.8-1.5 3-1.5 2.2 0 4 1.8 4 4.1 0 3.7-3.6 6.7-7 9.3z" />
  </svg>
);

export const StarIcon = ({ size = 16, color = 'currentColor', filled = false }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill={filled ? color : 'none'} stroke={color} strokeWidth="1.6" strokeLinejoin="round">
    <path d="M10 2.5l2.3 4.7 5.2.8-3.8 3.6.9 5.2L10 14.3l-4.6 2.5.9-5.2L2.5 8l5.2-.8L10 2.5z" />
  </svg>
);

export const EyeIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.6">
    <path d="M2 10s3-5.5 8-5.5S18 10 18 10s-3 5.5-8 5.5S2 10 2 10z" strokeLinejoin="round" />
    <circle cx="10" cy="10" r="2.6" />
  </svg>
);

export const EyeArrowIcon = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 9s2.8-5 7.5-5c2 0 3.6.9 4.9 2" />
    <path d="M14.5 2.5L15 6.6l-4-.7" />
    <path d="M18 11s-2.8 5-7.5 5c-2 0-3.6-.9-4.9-2" />
    <path d="M5.5 17.5L5 13.4l4 .7" />
  </svg>
);

export const PinIcon = ({ size = 12, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round">
    <path d="M10 18s6-5.1 6-9.5a6 6 0 10-12 0C4 12.9 10 18 10 18z" />
    <circle cx="10" cy="8.5" r="2.2" />
  </svg>
);
