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

export default function GameScreen() {
  const { state, settings } = useGame();
  const theme = themes[settings.currentTheme];
  const [showSettings, setShowSettings] = useState(false);
  const [showShop, setShowShop] = useState(false);

  if (showSettings) {
    return <SettingsScreen onBack={() => setShowSettings(false)} />;
  }

  if (showShop) {
    return <ShopScreen onBack={() => setShowShop(false)} />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <Header
          onSettings={() => setShowSettings(true)}
          onShop={() => setShowShop(true)}
        />
        <GameBoard />
        <GameOverModal visible={state.gameOver} />
        <GameWonModal visible={state.gameWon} />
      </View>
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
