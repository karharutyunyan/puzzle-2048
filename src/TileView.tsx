import React, { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { Tile, ThemeColors } from '../types';
import { ANIMATION_DURATION } from '../constants/config';

interface TileViewProps {
  tile: Tile;
  tileSize: number;
  theme: ThemeColors;
}

export default function TileView({ tile, tileSize, theme }: TileViewProps) {
  const scale = useSharedValue(tile.isNew ? 0 : tile.mergedFrom ? 0.8 : 1);
  const opacity = useSharedValue(tile.isNew ? 0 : 1);

  useEffect(() => {
    if (tile.isNew) {
      scale.value = withDelay(
        ANIMATION_DURATION,
        withTiming(1, { duration: ANIMATION_DURATION, easing: Easing.bezier(0.25, 0.1, 0.25, 1) })
      );
      opacity.value = withDelay(
        ANIMATION_DURATION,
        withTiming(1, { duration: ANIMATION_DURATION / 2 })
      );
    } else if (tile.mergedFrom) {
      scale.value = withSequence(
        withTiming(1.2, { duration: ANIMATION_DURATION / 2 }),
        withTiming(1, { duration: ANIMATION_DURATION / 2 })
      );
    }
  }, [tile.isNew, tile.mergedFrom, scale, opacity]);

  const tileColors = theme.tileColors[tile.value] || {
    background: '#3c3a32',
    text: '#f9f6f2',
  };

  const fontSize = tile.value >= 1000 ? tileSize * 0.28 : tile.value >= 100 ? tileSize * 0.35 : tileSize * 0.42;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.tile,
        {
          width: tileSize,
          height: tileSize,
          backgroundColor: tileColors.background,
          borderRadius: tileSize * 0.12,
          shadowColor: tileColors.background,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.5,
          shadowRadius: 8,
          elevation: 6,
        },
        animatedStyle,
      ]}
    >
      <Text
        style={[
          styles.tileText,
          {
            color: tileColors.text,
            fontSize,
          },
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {tile.value}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tile: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  tileText: {
    fontWeight: '800',
  },
});
