import { createContext } from 'react';
import type { Theme } from './useTheme';

/**
 * Shares the active theme with components deep in the tree (the maps). `App` provides it from its
 * single `useTheme` instance; calling `useTheme` again would create a second, unsynced state.
 */
export const ThemeContext = createContext<Theme>('day');
