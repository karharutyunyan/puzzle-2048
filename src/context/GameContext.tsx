import React, { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';
import { GameState, Direction, Grid, UserSettings, ThemeName } from '../types';
import {
  initializeGame,
  move,
  canMove,
  hasWon,
  addRandomTile,
  cloneGrid,
} from '../utils/gameLogic';
import {
  saveBestScore,
  loadBestScore,
  saveSettings,
  loadSettings,
  saveGameState,
  loadGameState,
  clearGameState,
} from '../utils/storage';
import { INITIAL_SETTINGS } from '../constants/config';

interface GameContextType {
  state: GameState;
  settings: UserSettings;
  dispatch: React.Dispatch<GameAction>;
  newGame: () => void;
  handleMove: (direction: Direction) => void;
  undoMove: () => void;
  continuePlaying: () => void;
  updateSettings: (updates: Partial<UserSettings>) => void;
  canUndo: boolean;
}

type GameAction =
  | { type: 'SET_GRID'; grid: Grid; score: number }
  | { type: 'SET_BEST_SCORE'; bestScore: number }
  | { type: 'GAME_OVER' }
  | { type: 'GAME_WON' }
  | { type: 'CONTINUE_PLAYING' }
  | { type: 'NEW_GAME'; grid: Grid }
  | { type: 'MOVE'; grid: Grid; score: number }
  | { type: 'RESTORE_STATE'; state: Partial<GameState> };

const initialGameState: GameState = {
  grid: [],
  score: 0,
  bestScore: 0,
  gameOver: false,
  gameWon: false,
  moves: 0,
  canContinue: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_GRID':
      return { ...state, grid: action.grid, score: action.score };
    case 'SET_BEST_SCORE':
      return { ...state, bestScore: action.bestScore };
    case 'GAME_OVER':
      return { ...state, gameOver: true };
    case 'GAME_WON':
      return { ...state, gameWon: true, canContinue: true };
    case 'CONTINUE_PLAYING':
      return { ...state, gameWon: false, canContinue: false };
    case 'NEW_GAME':
      return {
        ...state,
        grid: action.grid,
        score: 0,
        gameOver: false,
        gameWon: false,
        moves: 0,
        canContinue: false,
      };
    case 'MOVE': {
      const newBest = Math.max(state.bestScore, state.score + action.score);
      return {
        ...state,
        grid: action.grid,
        score: state.score + action.score,
        bestScore: newBest,
        moves: state.moves + 1,
      };
    }
    case 'RESTORE_STATE':
      return { ...state, ...action.state };
    default:
      return state;
  }
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  const [settings, setSettings] = React.useState<UserSettings>(INITIAL_SETTINGS);
  const previousGridRef = useRef<{ grid: Grid; score: number } | null>(null);
  const [canUndo, setCanUndo] = React.useState(false);
  const initialized = useRef(false);

  // Load saved state on mount
  useEffect(() => {
    async function loadSavedState() {
      const [bestScore, savedSettings, savedState] = await Promise.all([
        loadBestScore(),
        loadSettings(),
        loadGameState(),
      ]);

      dispatch({ type: 'SET_BEST_SCORE', bestScore });
      setSettings(savedSettings);

      if (savedState) {
        try {
          const parsed = JSON.parse(savedState);
          dispatch({
            type: 'RESTORE_STATE',
            state: {
              grid: parsed.grid,
              score: parsed.score,
              moves: parsed.moves || 0,
              gameOver: parsed.gameOver || false,
              gameWon: parsed.gameWon || false,
            },
          });
          initialized.current = true;
          return;
        } catch {
          // Invalid saved state, start new game
        }
      }

      const { grid } = initializeGame();
      dispatch({ type: 'NEW_GAME', grid });
      initialized.current = true;
    }

    loadSavedState();
  }, []);

  // Save game state when it changes
  useEffect(() => {
    if (!initialized.current) return;
    if (state.grid.length === 0) return;

    const stateToSave = JSON.stringify({
      grid: state.grid,
      score: state.score,
      moves: state.moves,
      gameOver: state.gameOver,
      gameWon: state.gameWon,
    });
    saveGameState(stateToSave);
  }, [state.grid, state.score, state.moves, state.gameOver, state.gameWon]);

  // Save best score when it changes
  useEffect(() => {
    if (state.bestScore > 0) {
      saveBestScore(state.bestScore);
    }
  }, [state.bestScore]);

  const newGame = useCallback(() => {
    const { grid } = initializeGame();
    dispatch({ type: 'NEW_GAME', grid });
    previousGridRef.current = null;
    setCanUndo(false);
    clearGameState();

    // Increment games played
    setSettings((prev) => {
      const updated = { ...prev, gamesPlayed: prev.gamesPlayed + 1 };
      saveSettings(updated);
      return updated;
    });
  }, []);

  const handleMove = useCallback(
    (direction: Direction) => {
      if (state.gameOver || (state.gameWon && state.canContinue)) return;

      // Save current state for undo
      previousGridRef.current = {
        grid: cloneGrid(state.grid),
        score: state.score,
      };

      const { grid: newGrid, score, moved } = move(state.grid, direction);

      if (!moved) return;

      const { grid: gridWithNewTile } = addRandomTile(newGrid);
      dispatch({ type: 'MOVE', grid: gridWithNewTile, score });
      setCanUndo(true);

      // Check game over
      if (!canMove(gridWithNewTile)) {
        setTimeout(() => {
          dispatch({ type: 'GAME_OVER' });
        }, 300);
      }

      // Check win
      if (hasWon(gridWithNewTile) && !state.gameWon) {
        setTimeout(() => {
          dispatch({ type: 'GAME_WON' });
        }, 300);
      }
    },
    [state.grid, state.score, state.gameOver, state.gameWon, state.canContinue]
  );

  const undoMove = useCallback(() => {
    if (!previousGridRef.current) return;
    dispatch({
      type: 'SET_GRID',
      grid: previousGridRef.current.grid,
      score: previousGridRef.current.score,
    });
    previousGridRef.current = null;
    setCanUndo(false);
  }, []);

  const continuePlaying = useCallback(() => {
    dispatch({ type: 'CONTINUE_PLAYING' });
  }, []);

  const updateSettings = useCallback((updates: Partial<UserSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...updates };
      saveSettings(updated);
      return updated;
    });
  }, []);

  return (
    <GameContext.Provider
      value={{
        state,
        settings,
        dispatch,
        newGame,
        handleMove,
        undoMove,
        continuePlaying,
        updateSettings,
        canUndo,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame(): GameContextType {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
