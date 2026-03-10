import React, { useMemo } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useGame } from '../context/GameContext';
import { useHaptics } from '../hooks/useHaptics';
import { themes } from '../constants/themes';
import { GRID_SIZE, TILE_MARGIN } from '../constants/config';
import { Direction } from '../types';
import TileView from './TileView';

const SWIPE_THRESHOLD = 20;

export default function GameBoard() {
  const { state, settings, handleMove } = useGame();
  const { lightFeedback, mediumFeedback } = useHaptics();
  const theme = themes[settings.currentTheme];

  const screenWidth = Dimensions.get('window').width;
  const boardSize = Math.min(screenWidth - 32, 400);
  const cellSize = (boardSize - TILE_MARGIN * (GRID_SIZE + 1)) / GRID_SIZE;

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .minDistance(SWIPE_THRESHOLD)
        .onEnd((event) => {
          const { translationX, translationY } = event;
          const absX = Math.abs(translationX);
          const absY = Math.abs(translationY);

          if (absX < SWIPE_THRESHOLD && absY < SWIPE_THRESHOLD) return;

          let direction: Direction;
          if (absX > absY) {
            direction = translationX > 0 ? 'right' : 'left';
          } else {
            direction = translationY > 0 ? 'down' : 'up';
          }

          handleMove(direction);
          if (absX > 50 || absY > 50) {
            mediumFeedback();
          } else {
            lightFeedback();
          }
        }),
    [handleMove, lightFeedback, mediumFeedback]
  );

  const renderEmptyCells = () => {
    const cells = [];
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        cells.push(
          <View
            key={`empty-${row}-${col}`}
            style={[
              styles.emptyCell,
              {
                width: cellSize,
                height: cellSize,
                backgroundColor: theme.cellBackground,
                borderRadius: cellSize * 0.08,
                top: TILE_MARGIN + row * (cellSize + TILE_MARGIN),
                left: TILE_MARGIN + col * (cellSize + TILE_MARGIN),
              },
            ]}
          />
        );
      }
    }
    return cells;
  };

  const renderTiles = () => {
    if (!state.grid || state.grid.length === 0) return null;
    const tiles = [];
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        const tile = state.grid[row]?.[col];
        if (tile) {
          tiles.push(
            <View
              key={tile.id}
              style={{
                position: 'absolute',
                top: TILE_MARGIN + tile.row * (cellSize + TILE_MARGIN),
                left: TILE_MARGIN + tile.col * (cellSize + TILE_MARGIN),
              }}
            >
              <TileView tile={tile} tileSize={cellSize} theme={theme} />
            </View>
          );
        }
      }
    }
    return tiles;
  };

  return (
    <GestureDetector gesture={panGesture}>
      <View
        style={[
          styles.board,
          {
            width: boardSize,
            height: boardSize,
            backgroundColor: theme.boardBackground,
            borderRadius: 12,
          },
        ]}
      >
        {renderEmptyCells()}
        {renderTiles()}
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  board: {
    position: 'relative',
    overflow: 'hidden',
  },
  emptyCell: {
    position: 'absolute',
  },
});
