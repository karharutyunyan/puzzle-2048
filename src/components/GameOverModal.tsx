import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Modal } from 'react-native';
import { useGame } from '../context/GameContext';
import { useAdManager } from '../hooks/useAdManager';
import { themes } from '../constants/themes';

interface GameOverModalProps {
  visible: boolean;
}

export default function GameOverModal({ visible }: GameOverModalProps) {
  const { state, settings, newGame } = useGame();
  const { showRewarded } = useAdManager();
  const theme = themes[settings.currentTheme];

  const handleWatchAd = async () => {
    const rewarded = await showRewarded();
    if (rewarded) {
      // In production: undo last move or continue game
      newGame();
    }
  };

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: theme.background }]}>
          <Text style={[styles.title, { color: theme.textPrimary }]}>Game Over!</Text>
          <Text style={[styles.scoreText, { color: theme.textPrimary }]}>
            Score: {state.score}
          </Text>
          {state.score === state.bestScore && state.score > 0 && (
            <Text style={[styles.newBest, { color: theme.buttonPrimary }]}>
              New Best Score!
            </Text>
          )}
          <View style={styles.moves}>
            <Text style={[styles.movesText, { color: theme.textSecondary }]}>
              Moves: {state.moves}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.buttonPrimary }]}
            onPress={newGame}
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>Play Again</Text>
          </TouchableOpacity>

          {!settings.adsRemoved && (
            <TouchableOpacity
              style={[styles.adButton, { borderColor: theme.buttonPrimary }]}
              onPress={handleWatchAd}
            >
              <Text style={[styles.adButtonText, { color: theme.buttonPrimary }]}>
                Watch Ad to Continue
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    width: '80%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 12,
  },
  scoreText: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  newBest: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  moves: {
    marginBottom: 24,
  },
  movesText: {
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
  },
  adButton: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    borderWidth: 2,
  },
  adButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
