import { useCallback, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { AD_CONFIG } from '../constants/config';

/**
 * Ad Manager Hook
 * 
 * This hook provides ad management functionality.
 * In production, integrate with react-native-google-mobile-ads:
 * 
 * 1. Install: npx expo install react-native-google-mobile-ads
 * 2. Configure app.json with AdMob app IDs
 * 3. Replace the placeholder methods below with real AdMob calls
 * 
 * Current implementation uses placeholder/mock functions that log
 * ad events for development and testing purposes.
 */
export function useAdManager() {
  const { settings } = useGame();
  const gameCountRef = useRef(0);

  const showInterstitial = useCallback(async (): Promise<boolean> => {
    if (settings.adsRemoved) return false;

    gameCountRef.current += 1;
    if (gameCountRef.current % AD_CONFIG.gamesBeforeInterstitial !== 0) {
      return false;
    }

    // In production, load and show interstitial ad:
    // const interstitial = InterstitialAd.createForAdRequest(AD_CONFIG.interstitialId.android);
    // await interstitial.load();
    // await interstitial.show();
    console.log('[AdManager] Would show interstitial ad');
    return true;
  }, [settings.adsRemoved]);

  const showRewarded = useCallback(async (): Promise<boolean> => {
    // In production, load and show rewarded ad:
    // const rewarded = RewardedAd.createForAdRequest(AD_CONFIG.rewardedId.android);
    // await rewarded.load();
    // const result = await rewarded.show();
    // return result.type === 'earned_reward';
    console.log('[AdManager] Would show rewarded ad');

    // Simulate successful reward in development
    return true;
  }, []);

  return {
    showInterstitial,
    showRewarded,
  };
}
