import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface AdBannerProps {
  size?: 'banner' | 'largeBanner';
  label?: string;
}

/**
 * AdBanner — Placeholder for Google AdMob banner ads.
 *
 * HOW TO ACTIVATE REAL ADS:
 * 1. Install: npx expo install react-native-google-mobile-ads
 * 2. Replace this component with:
 *
 *    import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
 *
 *    <BannerAd
 *      unitId={AD_CONFIG.bannerId.android}   // or .ios
 *      size={BannerAdSize.BANNER}
 *      requestOptions={{ requestNonPersonalizedAdsOnly: true }}
 *    />
 *
 * 3. Replace AD_CONFIG IDs in src/constants/config.ts with your real AdMob IDs.
 */
export default function AdBanner({ size = 'banner', label = 'Advertisement' }: AdBannerProps) {
  const height = size === 'largeBanner' ? 100 : 52;

  return (
    <View style={[styles.container, { height }]}>
      <View style={styles.inner}>
        <Text style={styles.adLabel}>{label}</Text>
        <Text style={styles.adPlaceholder}>[ Ad Banner — {size === 'largeBanner' ? '320×100' : '320×52'} ]</Text>
        <Text style={styles.adNote}>Replace with BannerAd from react-native-google-mobile-ads</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#f0f0f0',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  adLabel: {
    fontSize: 9,
    color: '#999',
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  adPlaceholder: {
    fontSize: 11,
    color: '#bbb',
    fontWeight: '600',
  },
  adNote: {
    fontSize: 9,
    color: '#ccc',
  },
});
