import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  Switch,
  ScrollView,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { themes, themeNames } from '../constants/themes';
import { ThemeName } from '../types';

interface SettingsScreenProps {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const { settings, updateSettings } = useGame();
  const theme = themes[settings.currentTheme];

  const handleThemeChange = (themeName: ThemeName) => {
    if (settings.unlockedThemes.includes(themeName)) {
      updateSettings({ currentTheme: themeName });
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={[styles.backText, { color: theme.textPrimary }]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.section, { backgroundColor: theme.boardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>PREFERENCES</Text>
          
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: theme.buttonText }]}>Sound Effects</Text>
            <Switch
              value={settings.soundEnabled}
              onValueChange={(value) => updateSettings({ soundEnabled: value })}
              trackColor={{ false: theme.cellBackground, true: theme.buttonPrimary }}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cellBackground }]} />

          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: theme.buttonText }]}>Haptic Feedback</Text>
            <Switch
              value={settings.hapticsEnabled}
              onValueChange={(value) => updateSettings({ hapticsEnabled: value })}
              trackColor={{ false: theme.cellBackground, true: theme.buttonPrimary }}
            />
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.boardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>THEMES</Text>
          {themeNames.map((t) => {
            const isUnlocked = settings.unlockedThemes.includes(t.key);
            const isActive = settings.currentTheme === t.key;

            return (
              <TouchableOpacity
                key={t.key}
                style={[
                  styles.themeRow,
                  isActive && { backgroundColor: theme.buttonPrimary + '20' },
                ]}
                onPress={() => handleThemeChange(t.key)}
                disabled={!isUnlocked}
              >
                <View style={styles.themeInfo}>
                  <View
                    style={[
                      styles.themePreview,
                      { backgroundColor: themes[t.key].boardBackground },
                    ]}
                  >
                    <View
                      style={[
                        styles.themePreviewInner,
                        { backgroundColor: themes[t.key].tileColors[2048]?.background || '#edc22e' },
                      ]}
                    />
                  </View>
                  <View>
                    <Text style={[styles.themeName, { color: theme.buttonText }]}>{t.label}</Text>
                    {!isUnlocked && (
                      <Text style={[styles.themePrice, { color: theme.textSecondary }]}>
                        {t.price} coins
                      </Text>
                    )}
                  </View>
                </View>
                {isActive && (
                  <Text style={[styles.checkmark, { color: theme.buttonPrimary }]}>Active</Text>
                )}
                {!isUnlocked && (
                  <Text style={[styles.locked, { color: theme.textSecondary }]}>Locked</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={[styles.section, { backgroundColor: theme.boardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>STATS</Text>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: theme.buttonText }]}>Games Played</Text>
            <Text style={[styles.statValue, { color: theme.buttonText }]}>
              {settings.gamesPlayed}
            </Text>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.cellBackground }]} />
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: theme.buttonText }]}>Coins</Text>
            <Text style={[styles.statValue, { color: theme.buttonText }]}>
              {settings.coins}
            </Text>
          </View>
        </View>

        <Text style={[styles.version, { color: theme.textSecondary }]}>
          Puzzle 2048 v1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
  },
  placeholder: {
    width: 50,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 12,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    marginVertical: 4,
  },
  themeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
  },
  themeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  themePreview: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themePreviewInner: {
    width: 24,
    height: 24,
    borderRadius: 4,
  },
  themeName: {
    fontSize: 16,
    fontWeight: '600',
  },
  themePrice: {
    fontSize: 12,
    fontWeight: '500',
  },
  checkmark: {
    fontSize: 14,
    fontWeight: '700',
  },
  locked: {
    fontSize: 14,
    fontWeight: '600',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginVertical: 16,
  },
});
