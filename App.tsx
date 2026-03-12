import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { GameProvider } from './src/context/GameContext';
import GameScreen from './src/screens/GameScreen';

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <GameProvider>
        <StatusBar style="auto" />
        <GameScreen />
      </GameProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
