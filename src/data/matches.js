// Mock data for the Matches tab. time = { en, zh } display string.

export const matchData = {
  admirers: [
    { girlId: 'yuqing', time: { en: '2h ago', zh: '2 小时前' } },
    { girlId: 'lemon', time: { en: '5h ago', zh: '5 小时前' } },
    { girlId: 'xiaolu', time: { en: 'Yesterday', zh: '昨天' } },
    { girlId: 'anran', time: { en: '3d ago', zh: '3 天前' } },
  ],
  favorites: [
    { girlId: 'mengmeng', time: { en: '1h ago', zh: '1 小时前' } },
    { girlId: 'siqi', time: { en: 'Yesterday', zh: '昨天' } },
    { girlId: 'zixuan', time: { en: '2d ago', zh: '2 天前' } },
  ],
  visitors: [
    { girlId: 'lemon', time: { en: '10m ago', zh: '10 分钟前' } },
    { girlId: 'tiantian', time: { en: '1h ago', zh: '1 小时前' } },
    { girlId: 'mengmeng', time: { en: '6h ago', zh: '6 小时前' } },
    { girlId: 'wanwan', time: { en: 'Yesterday', zh: '昨天' } },
    { girlId: 'yuqing', time: { en: '2d ago', zh: '2 天前' } },
  ],
  viewed: [
    { girlId: 'yuqing', time: { en: '30m ago', zh: '30 分钟前' } },
    { girlId: 'mengmeng', time: { en: '3h ago', zh: '3 小时前' } },
    { girlId: 'xinyu', time: { en: 'Yesterday', zh: '昨天' } },
    { girlId: 'wangjing', time: { en: '4d ago', zh: '4 天前' } },
  ],
};

// category key -> i18n keys
export const MATCH_CATEGORIES = [
  { key: 'admirers', titleKey: 'admirers', descKey: 'admirersDesc' },
  { key: 'favorites', titleKey: 'favorites', descKey: 'favoritesDesc' },
  { key: 'visitors', titleKey: 'visitors', descKey: 'visitorsDesc' },
  { key: 'viewed', titleKey: 'viewedList', descKey: 'viewedListDesc' },
];
