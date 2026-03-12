export interface Tile {
  id: string;
  value: number;
  row: number;
  col: number;
  mergedFrom?: boolean;
  isNew?: boolean;
}

export type Grid = (Tile | null)[][];

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface GameState {
  grid: Grid;
  score: number;
  bestScore: number;
  gameOver: boolean;
  gameWon: boolean;
  moves: number;
  canContinue: boolean;
}

export interface ThemeColors {
  background: string;
  boardBackground: string;
  cellBackground: string;
  scoreBackground: string;
  textPrimary: string;
  textSecondary: string;
  buttonPrimary: string;
  buttonText: string;
  tileColors: Record<number, { background: string; text: string }>;
}

export type ThemeName = 'classic' | 'dark' | 'neon' | 'pastel';

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: string;
  productId: string;
  type: 'theme' | 'remove_ads' | 'coins';
  coinAmount?: number;
}

export interface UserSettings {
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  currentTheme: ThemeName;
  adsRemoved: boolean;
  coins: number;
  unlockedThemes: ThemeName[];
  gamesPlayed: number;
}
