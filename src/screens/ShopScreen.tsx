import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useGame } from '../context/GameContext';
import { themes, themeNames } from '../constants/themes';
import { ThemeName, ShopItem } from '../types';

interface ShopScreenProps {
  onBack: () => void;
}

const shopItems: ShopItem[] = [
  {
    id: 'remove_ads',
    name: 'Remove Ads',
    description: 'Enjoy an ad-free gaming experience forever',
    price: '$2.99',
    productId: 'com.puzzle2048.removeads',
    type: 'remove_ads',
  },
  {
    id: 'coins_100',
    name: '100 Coins',
    description: 'A handful of coins to unlock themes',
    price: '$0.99',
    productId: 'com.puzzle2048.coins.100',
    type: 'coins',
    coinAmount: 100,
  },
  {
    id: 'coins_500',
    name: '500 Coins',
    description: 'A bag full of coins - best value!',
    price: '$3.99',
    productId: 'com.puzzle2048.coins.500',
    type: 'coins',
    coinAmount: 500,
  },
];

export default function ShopScreen({ onBack }: ShopScreenProps) {
  const { settings, updateSettings } = useGame();
  const theme = themes[settings.currentTheme];

  const handlePurchase = (item: ShopItem) => {
    /**
     * In production, integrate with expo-in-app-purchases:
     * 
     * 1. Install: npx expo install expo-in-app-purchases
     * 2. Configure in app.json
     * 3. Use IAPManager to process purchases
     * 
     * For now, we show a placeholder alert.
     */
    Alert.alert(
      'Purchase',
      `This would initiate a purchase for "${item.name}" at ${item.price}.\n\nIn-app purchases require a production build with store configuration.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Simulate Purchase',
          onPress: () => {
            if (item.type === 'remove_ads') {
              updateSettings({ adsRemoved: true });
              Alert.alert('Success', 'Ads have been removed!');
            } else if (item.type === 'coins' && item.coinAmount) {
              updateSettings({ coins: settings.coins + item.coinAmount });
              Alert.alert('Success', `${item.coinAmount} coins added!`);
            }
          },
        },
      ]
    );
  };

  const handleUnlockTheme = (themeName: ThemeName, price: number) => {
    if (settings.coins >= price) {
      updateSettings({
        coins: settings.coins - price,
        unlockedThemes: [...settings.unlockedThemes, themeName],
      });
      Alert.alert('Success', 'Theme unlocked!');
    } else {
      Alert.alert('Not Enough Coins', `You need ${price - settings.coins} more coins.`);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={[styles.backText, { color: theme.textPrimary }]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.textPrimary }]}>Shop</Text>
        <View style={styles.coinDisplay}>
          <Text style={[styles.coinText, { color: theme.buttonPrimary }]}>
            {settings.coins} coins
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.section, { backgroundColor: theme.boardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            PREMIUM FEATURES
          </Text>
          {shopItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.shopItem, { borderColor: theme.cellBackground }]}
              onPress={() => handlePurchase(item)}
              disabled={item.type === 'remove_ads' && settings.adsRemoved}
            >
              <View style={styles.itemInfo}>
                <Text style={[styles.itemName, { color: theme.buttonText }]}>{item.name}</Text>
                <Text style={[styles.itemDesc, { color: theme.textSecondary }]}>
                  {item.description}
                </Text>
              </View>
              <View
                style={[
                  styles.priceTag,
                  {
                    backgroundColor:
                      item.type === 'remove_ads' && settings.adsRemoved
                        ? theme.cellBackground
                        : theme.buttonPrimary,
                  },
                ]}
              >
                <Text style={[styles.priceText, { color: theme.buttonText }]}>
                  {item.type === 'remove_ads' && settings.adsRemoved ? 'Owned' : item.price}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.section, { backgroundColor: theme.boardBackground }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            THEME PACKS
          </Text>
          {themeNames
            .filter((t) => t.price > 0)
            .map((t) => {
              const isUnlocked = settings.unlockedThemes.includes(t.key);
              return (
                <TouchableOpacity
                  key={t.key}
                  style={[styles.shopItem, { borderColor: theme.cellBackground }]}
                  onPress={() => handleUnlockTheme(t.key, t.price)}
                  disabled={isUnlocked}
                >
                  <View style={styles.itemInfo}>
                    <View style={styles.themeRow}>
                      <View
                        style={[
                          styles.themePreview,
                          { backgroundColor: themes[t.key].boardBackground },
                        ]}
                      >
                        <View
                          style={[
                            styles.themePreviewInner,
                            {
                              backgroundColor:
                                themes[t.key].tileColors[2048]?.background || '#edc22e',
                            },
                          ]}
                        />
                      </View>
                      <View>
                        <Text style={[styles.itemName, { color: theme.buttonText }]}>
                          {t.label}
                        </Text>
                        <Text style={[styles.itemDesc, { color: theme.textSecondary }]}>
                          A unique visual experience
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View
                    style={[
                      styles.priceTag,
                      {
                        backgroundColor: isUnlocked
                          ? theme.cellBackground
                          : theme.buttonPrimary,
                      },
                    ]}
                  >
                    <Text style={[styles.priceText, { color: theme.buttonText }]}>
                      {isUnlocked ? 'Owned' : `${t.price} coins`}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
        </View>

        <Text style={[styles.disclaimer, { color: theme.textSecondary }]}>
          Purchases are processed through the App Store / Google Play. All purchases are
          non-refundable.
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
  coinDisplay: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  coinText: {
    fontSize: 14,
    fontWeight: '700',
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
  shopItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  itemInfo: {
    flex: 1,
    marginRight: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  itemDesc: {
    fontSize: 12,
    fontWeight: '500',
  },
  themeRow: {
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
  priceTag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  priceText: {
    fontSize: 14,
    fontWeight: '700',
  },
  disclaimer: {
    textAlign: 'center',
    fontSize: 11,
    marginVertical: 16,
    paddingHorizontal: 20,
    lineHeight: 16,
  },
});
