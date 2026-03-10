import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useGame } from '../context/GameContext';
import { themes } from '../constants/themes';
import ScoreBoard from './ScoreBoard';

interface HeaderProps {
  onSettings: () => void;
  onShop: () => void;
}

export default function Header({ onSettings, onShop }: HeaderProps) {
  const { settings, newGame, undoMove, canUndo } = useGame();
  const theme = themes[settings.currentTheme];

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={[styles.title, { color: theme.textPrimary }]}>2048</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Join the tiles!
          </Text>
        </View>
        <ScoreBoard />
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: theme.buttonPrimary }]}
          onPress={newGame}
        >
          <Text style={[styles.actionButtonText, { color: theme.buttonText }]}>New Game</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.actionButton,
            {
              backgroundColor: canUndo ? theme.buttonPrimary : theme.cellBackground,
            },
          ]}
          onPress={undoMove}
          disabled={!canUndo}
        >
          <Text
            style={[
              styles.actionButtonText,
              { color: canUndo ? theme.buttonText : theme.textSecondary },
            ]}
          >
            Undo
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: theme.scoreBackground }]}
          onPress={onSettings}
        >
          <Text style={styles.iconText}>&#9881;</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.iconButton, { backgroundColor: theme.scoreBackground }]}
          onPress={onShop}
        >
          <Text style={styles.iconText}>&#128176;</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    lineHeight: 52,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
});
