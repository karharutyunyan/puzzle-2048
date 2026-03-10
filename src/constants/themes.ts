import { ThemeColors, ThemeName } from '../types';

const classicTileColors: Record<number, { background: string; text: string }> = {
  2: { background: '#eee4da', text: '#776e65' },
  4: { background: '#ede0c8', text: '#776e65' },
  8: { background: '#f2b179', text: '#f9f6f2' },
  16: { background: '#f59563', text: '#f9f6f2' },
  32: { background: '#f67c5f', text: '#f9f6f2' },
  64: { background: '#f65e3b', text: '#f9f6f2' },
  128: { background: '#edcf72', text: '#f9f6f2' },
  256: { background: '#edcc61', text: '#f9f6f2' },
  512: { background: '#edc850', text: '#f9f6f2' },
  1024: { background: '#edc53f', text: '#f9f6f2' },
  2048: { background: '#edc22e', text: '#f9f6f2' },
  4096: { background: '#3c3a32', text: '#f9f6f2' },
  8192: { background: '#3c3a32', text: '#f9f6f2' },
};

const darkTileColors: Record<number, { background: string; text: string }> = {
  2: { background: '#4a4a4a', text: '#e0e0e0' },
  4: { background: '#5a5a5a', text: '#e0e0e0' },
  8: { background: '#c47b2a', text: '#ffffff' },
  16: { background: '#d4742a', text: '#ffffff' },
  32: { background: '#e45a3a', text: '#ffffff' },
  64: { background: '#e43a1a', text: '#ffffff' },
  128: { background: '#c4a02a', text: '#ffffff' },
  256: { background: '#c49a1a', text: '#ffffff' },
  512: { background: '#c4960a', text: '#ffffff' },
  1024: { background: '#c49200', text: '#ffffff' },
  2048: { background: '#ffd700', text: '#1a1a2e' },
  4096: { background: '#ff4500', text: '#ffffff' },
  8192: { background: '#ff0000', text: '#ffffff' },
};

const neonTileColors: Record<number, { background: string; text: string }> = {
  2: { background: '#1a1a3e', text: '#00ff88' },
  4: { background: '#1a1a4e', text: '#00ff88' },
  8: { background: '#ff006e', text: '#ffffff' },
  16: { background: '#ff4488', text: '#ffffff' },
  32: { background: '#8338ec', text: '#ffffff' },
  64: { background: '#3a86ff', text: '#ffffff' },
  128: { background: '#ff006e', text: '#ffffff' },
  256: { background: '#fb5607', text: '#ffffff' },
  512: { background: '#ffbe0b', text: '#1a1a2e' },
  1024: { background: '#00f5d4', text: '#1a1a2e' },
  2048: { background: '#00ff88', text: '#1a1a2e' },
  4096: { background: '#ff00ff', text: '#ffffff' },
  8192: { background: '#ffffff', text: '#1a1a2e' },
};

const pastelTileColors: Record<number, { background: string; text: string }> = {
  2: { background: '#fce4ec', text: '#5d4037' },
  4: { background: '#f3e5f5', text: '#5d4037' },
  8: { background: '#e8eaf6', text: '#ffffff' },
  16: { background: '#e3f2fd', text: '#ffffff' },
  32: { background: '#e0f7fa', text: '#ffffff' },
  64: { background: '#e8f5e9', text: '#ffffff' },
  128: { background: '#fff9c4', text: '#5d4037' },
  256: { background: '#ffe0b2', text: '#5d4037' },
  512: { background: '#ffccbc', text: '#5d4037' },
  1024: { background: '#d1c4e9', text: '#ffffff' },
  2048: { background: '#b2dfdb', text: '#5d4037' },
  4096: { background: '#c8e6c9', text: '#5d4037' },
  8192: { background: '#bbdefb', text: '#5d4037' },
};

export const themes: Record<ThemeName, ThemeColors> = {
  classic: {
    background: '#faf8ef',
    boardBackground: '#bbada0',
    cellBackground: '#cdc1b4',
    scoreBackground: '#bbada0',
    textPrimary: '#776e65',
    textSecondary: '#eee4da',
    buttonPrimary: '#8f7a66',
    buttonText: '#f9f6f2',
    tileColors: classicTileColors,
  },
  dark: {
    background: '#1a1a2e',
    boardBackground: '#16213e',
    cellBackground: '#2a2a4a',
    scoreBackground: '#16213e',
    textPrimary: '#e0e0e0',
    textSecondary: '#8888aa',
    buttonPrimary: '#0f3460',
    buttonText: '#e0e0e0',
    tileColors: darkTileColors,
  },
  neon: {
    background: '#0a0a1a',
    boardBackground: '#1a1a3e',
    cellBackground: '#2a2a5e',
    scoreBackground: '#1a1a3e',
    textPrimary: '#00ff88',
    textSecondary: '#8888ff',
    buttonPrimary: '#ff006e',
    buttonText: '#ffffff',
    tileColors: neonTileColors,
  },
  pastel: {
    background: '#fefefe',
    boardBackground: '#e8e0d8',
    cellBackground: '#f5ede6',
    scoreBackground: '#e8e0d8',
    textPrimary: '#5d4037',
    textSecondary: '#8d6e63',
    buttonPrimary: '#ef9a9a',
    buttonText: '#ffffff',
    tileColors: pastelTileColors,
  },
};

export const themeNames: { key: ThemeName; label: string; price: number }[] = [
  { key: 'classic', label: 'Classic', price: 0 },
  { key: 'dark', label: 'Dark Mode', price: 0 },
  { key: 'neon', label: 'Neon Glow', price: 100 },
  { key: 'pastel', label: 'Pastel Dream', price: 100 },
];
