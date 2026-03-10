import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, INITIAL_SETTINGS } from '../constants/config';
import { UserSettings } from '../types';

export async function saveBestScore(score: number): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.bestScore, score.toString());
  } catch (error) {
    console.warn('Failed to save best score:', error);
  }
}

export async function loadBestScore(): Promise<number> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.bestScore);
    return value ? parseInt(value, 10) : 0;
  } catch (error) {
    console.warn('Failed to load best score:', error);
    return 0;
  }
}

export async function saveSettings(settings: UserSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  } catch (error) {
    console.warn('Failed to save settings:', error);
  }
}

export async function loadSettings(): Promise<UserSettings> {
  try {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.settings);
    if (value) {
      return { ...INITIAL_SETTINGS, ...JSON.parse(value) };
    }
    return INITIAL_SETTINGS;
  } catch (error) {
    console.warn('Failed to load settings:', error);
    return INITIAL_SETTINGS;
  }
}

export async function saveGameState(state: string): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.gameState, state);
  } catch (error) {
    console.warn('Failed to save game state:', error);
  }
}

export async function loadGameState(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(STORAGE_KEYS.gameState);
  } catch (error) {
    console.warn('Failed to load game state:', error);
    return null;
  }
}

export async function clearGameState(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.gameState);
  } catch (error) {
    console.warn('Failed to clear game state:', error);
  }
}
