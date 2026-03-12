import { ThemeColors, ThemeName } from '../types';

const classicTileColors: Record<number, { background: string; text: string }> = {
  2:    { background: '#ffe0f0', text: '#c2185b' },
  4:    { background: '#fce4ec', text: '#ad1457' },
  8:    { background: '#ff80ab', text: '#ffffff' },
  16:   { background: '#ff4081', text: '#ffffff' },
  32:   { background: '#ff6b35', text: '#ffffff' },
  64:   { background: '#ff3d00', text: '#ffffff' },
  128:  { background: '#ffab00', text: '#ffffff' },
  256:  { background: '#ff6f00', text: '#ffffff' },
  512:  { background: '#00c853', text: '#ffffff' },
  1024: { background: '#00bcd4', text: '#ffffff' },
  2048: { background: '#6200ea', text: '#ffffff' },
  4096: { background: '#d500f9', text: '#ffffff' },
  8192: { background: '#ff1744', text: '#ffffff' },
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
  2:    { background: '#0d0d2b', text: '#39ff14' },
  4:    { background: '#0d0d3b', text: '#39ff14' },
  8:    { background: '#ff006e', text: '#ffffff' },
  16:   { background: '#ff44aa', text: '#ffffff' },
  32:   { background: '#7b2fff', text: '#ffffff' },
  64:   { background: '#00b4ff', text: '#ffffff' },
  128:  { background: '#ff2d78', text: '#ffffff' },
  256:  { background: '#ff5500', text: '#ffffff' },
  512:  { background: '#ffe600', text: '#0d0d2b' },
  1024: { background: '#00ffe0', text: '#0d0d2b' },
  2048: { background: '#39ff14', text: '#0d0d2b' },
  4096: { background: '#ff00ff', text: '#ffffff' },
  8192: { background: '#ffffff', text: '#0d0d2b' },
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
    background: '#fff0f6',
    boardBackground: '#c2185b',
    cellBackground: '#f8bbd0',
    scoreBackground: '#e91e8c',
    textPrimary: '#880e4f',
    textSecondary: '#f48fb1',
    buttonPrimary: '#e91e8c',
    buttonText: '#ffffff',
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
