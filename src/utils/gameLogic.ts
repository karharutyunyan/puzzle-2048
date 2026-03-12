import { Tile, Grid, Direction } from '../types';
import { GRID_SIZE } from '../constants/config';

let tileIdCounter = 0;

export function generateTileId(): string {
  tileIdCounter += 1;
  return `tile-${tileIdCounter}-${Date.now()}`;
}

export function resetTileIdCounter(): void {
  tileIdCounter = 0;
}

export function createEmptyGrid(): Grid {
  const grid: Grid = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    grid[row] = [];
    for (let col = 0; col < GRID_SIZE; col++) {
      grid[row][col] = null;
    }
  }
  return grid;
}

export function getEmptyCells(grid: Grid): { row: number; col: number }[] {
  const emptyCells: { row: number; col: number }[] = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] === null) {
        emptyCells.push({ row, col });
      }
    }
  }
  return emptyCells;
}

export function addRandomTile(grid: Grid): { grid: Grid; newTile: Tile | null } {
  const emptyCells = getEmptyCells(grid);
  if (emptyCells.length === 0) {
    return { grid, newTile: null };
  }

  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  const { row, col } = emptyCells[randomIndex];
  const value = Math.random() < 0.9 ? 2 : 4;
  const newTile: Tile = {
    id: generateTileId(),
    value,
    row,
    col,
    isNew: true,
  };

  const newGrid = cloneGrid(grid);
  newGrid[row][col] = newTile;
  return { grid: newGrid, newTile };
}

export function cloneGrid(grid: Grid): Grid {
  return grid.map((row) =>
    row.map((tile) => (tile ? { ...tile } : null))
  );
}

function rotateGrid(grid: Grid): Grid {
  const newGrid = createEmptyGrid();
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      newGrid[col][GRID_SIZE - 1 - row] = grid[row][col];
      if (newGrid[col][GRID_SIZE - 1 - row]) {
        newGrid[col][GRID_SIZE - 1 - row] = {
          ...newGrid[col][GRID_SIZE - 1 - row]!,
          row: col,
          col: GRID_SIZE - 1 - row,
        };
      }
    }
  }
  return newGrid;
}

function slideRowLeft(row: (Tile | null)[]): { row: (Tile | null)[]; score: number } {
  // Remove nulls
  const tiles = row.filter((tile): tile is Tile => tile !== null);
  const result: (Tile | null)[] = [];
  let score = 0;
  let i = 0;

  while (i < tiles.length) {
    if (i + 1 < tiles.length && tiles[i].value === tiles[i + 1].value) {
      const mergedValue = tiles[i].value * 2;
      result.push({
        id: generateTileId(),
        value: mergedValue,
        row: tiles[i].row,
        col: result.length,
        mergedFrom: true,
      });
      score += mergedValue;
      i += 2;
    } else {
      result.push({
        ...tiles[i],
        col: result.length,
      });
      i += 1;
    }
  }

  while (result.length < GRID_SIZE) {
    result.push(null);
  }

  return { row: result, score };
}

function slideLeft(grid: Grid): { grid: Grid; score: number; moved: boolean } {
  const newGrid: Grid = [];
  let totalScore = 0;
  let moved = false;

  for (let row = 0; row < GRID_SIZE; row++) {
    const { row: newRow, score } = slideRowLeft(grid[row]);
    newGrid.push(newRow);
    totalScore += score;

    // Update row indices
    for (let col = 0; col < GRID_SIZE; col++) {
      if (newGrid[row][col]) {
        newGrid[row][col] = { ...newGrid[row][col]!, row };
      }
    }

    // Check if anything moved
    for (let col = 0; col < GRID_SIZE; col++) {
      const oldTile = grid[row][col];
      const newTile = newGrid[row][col];
      if (
        (oldTile === null) !== (newTile === null) ||
        (oldTile && newTile && oldTile.value !== newTile.value)
      ) {
        moved = true;
      }
    }
  }

  return { grid: newGrid, score: totalScore, moved };
}

export function move(grid: Grid, direction: Direction): { grid: Grid; score: number; moved: boolean } {
  let rotatedGrid = cloneGrid(grid);
  let rotations = 0;

  switch (direction) {
    case 'left':
      rotations = 0;
      break;
    case 'down':
      rotations = 1;
      break;
    case 'right':
      rotations = 2;
      break;
    case 'up':
      rotations = 3;
      break;
  }

  // Rotate to make movement always "left"
  for (let i = 0; i < rotations; i++) {
    rotatedGrid = rotateGrid(rotatedGrid);
  }

  const { grid: slidGrid, score, moved } = slideLeft(rotatedGrid);

  // Rotate back
  let resultGrid = slidGrid;
  for (let i = 0; i < (4 - rotations) % 4; i++) {
    resultGrid = rotateGrid(resultGrid);
  }

  // Clear animation flags
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (resultGrid[row][col]) {
        resultGrid[row][col] = {
          ...resultGrid[row][col]!,
          isNew: false,
        };
      }
    }
  }

  return { grid: resultGrid, score, moved };
}

export function canMove(grid: Grid): boolean {
  // Check for empty cells
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] === null) return true;
    }
  }

  // Check for adjacent tiles with same value
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const tile = grid[row][col];
      if (!tile) continue;

      // Check right
      if (col + 1 < GRID_SIZE && grid[row][col + 1]?.value === tile.value) {
        return true;
      }
      // Check down
      if (row + 1 < GRID_SIZE && grid[row + 1][col]?.value === tile.value) {
        return true;
      }
    }
  }

  return false;
}

export function hasWon(grid: Grid): boolean {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col]?.value === 2048) return true;
    }
  }
  return false;
}

export function initializeGame(): { grid: Grid; score: number } {
  resetTileIdCounter();
  let grid = createEmptyGrid();
  const first = addRandomTile(grid);
  grid = first.grid;
  const second = addRandomTile(grid);
  grid = second.grid;
  return { grid, score: 0 };
}

export function serializeGrid(grid: Grid): string {
  return JSON.stringify(grid);
}

export function deserializeGrid(data: string): Grid {
  return JSON.parse(data) as Grid;
}
