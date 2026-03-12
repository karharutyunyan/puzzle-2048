import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Modal } from 'react-native';
import { useGame } from '../context/GameContext';
import { themes } from '../constants/themes';

interface GameWonModalProps {
  visible: boolean;
}

export default function GameWonModal({ visible }: GameWonModalProps) {
  const { state, settings, newGame, continuePlaying } = useGame();
  const theme = themes[settings.currentTheme];

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={[styles.modal, { backgroundColor: theme.background }]}>
          <Text style={styles.emoji}>🎉</Text>
          <Text style={[styles.title, { color: theme.buttonPrimary }]}>You Win!</Text>
          <Text style={[styles.subtitle, { color: theme.textPrimary }]}>
            You reached 2048!
          </Text>
          <Text style={[styles.scoreText, { color: theme.textPrimary }]}>
            Score: {state.score}
          </Text>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.buttonPrimary }]}
            onPress={continuePlaying}
          >
            <Text style={[styles.buttonText, { color: theme.buttonText }]}>Keep Going</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryButton, { borderColor: theme.buttonPrimary }]}
            onPress={newGame}
          >
            <Text style={[styles.secondaryButtonText, { color: theme.buttonPrimary }]}>
              New Game
            </Text>
          </TouchableOpacity>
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
  emoji: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  scoreText: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 24,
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
  secondaryButton: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    borderWidth: 2,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
