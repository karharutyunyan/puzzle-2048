import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { useGame } from '../context/GameContext';
import { themes } from '../constants/themes';
import GameBoard from '../components/GameBoard';
import Header from '../components/Header';
import GameOverModal from '../components/GameOverModal';
import GameWonModal from '../components/GameWonModal';
import SettingsScreen from './SettingsScreen';
import ShopScreen from './ShopScreen';
import AdBanner from '../components/AdBanner';

/**
 * AD PLACEMENT GUIDE
 * ─────────────────────────────────────────────────────
 * 1. TOP BANNER    → Below the header, always visible
 * 2. BOTTOM BANNER → Above safe area, always visible
 * 3. INTERSTITIAL  → Shown between games (see GameContext.tsx)
 *    Trigger:  call `showInterstitialAd()` inside `newGame()`
 *    Install:  npx expo install react-native-google-mobile-ads
 *    Docs:     https://docs.page/invertase/react-native-google-mobile-ads
 * ─────────────────────────────────────────────────────
 */

export default function GameScreen() {
  const { state, settings } = useGame();
  const theme = themes[settings.currentTheme];
  const [showSettings, setShowSettings] = useState(false);
  const [showShop, setShowShop] = useState(false);

  // Hide ads if user purchased "Remove Ads"
  const showAds = !settings.adsRemoved;

  if (showSettings) {
    return <SettingsScreen onBack={() => setShowSettings(false)} />;
  }

  if (showShop) {
    return <ShopScreen onBack={() => setShowShop(false)} />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>

      {/* ── TOP BANNER AD ── */}
      {showAds && <AdBanner size="banner" label="Top Banner Ad" />}

      <View style={styles.content}>
        <Header
          onSettings={() => setShowSettings(true)}
          onShop={() => setShowShop(true)}
        />
        <GameBoard />
        <GameOverModal visible={state.gameOver} />
        <GameWonModal visible={state.gameWon} />
      </View>

      {/* ── BOTTOM BANNER AD ── */}
      {showAds && <AdBanner size="largeBanner" label="Bottom Banner Ad" />}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
  },
});
