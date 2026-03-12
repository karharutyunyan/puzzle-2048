export const GRID_SIZE = 4;
export const ANIMATION_DURATION = 150;
export const TILE_MARGIN = 8;

// Ad configuration
export const AD_CONFIG = {
  interstitialId: {
    android: 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyy',
    ios: 'ca-app-pub-xxxxxxxxxxxxx/zzzzzzzzzz',
  },
  rewardedId: {
    android: 'ca-app-pub-xxxxxxxxxxxxx/aaaaaaaaaa',
    ios: 'ca-app-pub-xxxxxxxxxxxxx/bbbbbbbbbb',
  },
  gamesBeforeInterstitial: 3,
};

// In-app purchase product IDs
export const IAP_PRODUCTS = {
  removeAds: 'com.puzzle2048.removeads',
  themeNeon: 'com.puzzle2048.theme.neon',
  themePastel: 'com.puzzle2048.theme.pastel',
  coins100: 'com.puzzle2048.coins.100',
  coins500: 'com.puzzle2048.coins.500',
};

export const STORAGE_KEYS = {
  bestScore: '@puzzle2048_bestScore',
  settings: '@puzzle2048_settings',
  gameState: '@puzzle2048_gameState',
};

export const INITIAL_SETTINGS = {
  soundEnabled: true,
  hapticsEnabled: true,
  currentTheme: 'classic' as const,
  adsRemoved: false,
  coins: 0,
  unlockedThemes: ['classic' as const, 'dark' as const],
  gamesPlayed: 0,
};
