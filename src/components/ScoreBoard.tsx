import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useGame } from '../context/GameContext';
import { themes } from '../constants/themes';

export default function ScoreBoard() {
  const { state, settings } = useGame();
  const theme = themes[settings.currentTheme];

  return (
    <View style={styles.container}>
      <View style={[styles.scoreBox, { backgroundColor: theme.scoreBackground }]}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>SCORE</Text>
        <Text style={[styles.value, { color: theme.buttonText }]}>{state.score}</Text>
      </View>
      <View style={[styles.scoreBox, { backgroundColor: theme.scoreBackground }]}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>BEST</Text>
        <Text style={[styles.value, { color: theme.buttonText }]}>{state.bestScore}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
  },
  scoreBox: {
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 8,
    alignItems: 'center',
    minWidth: 90,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  value: {
    fontSize: 22,
    fontWeight: '800',
  },
});
