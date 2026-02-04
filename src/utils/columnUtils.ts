import { COLUMN_COLOR_VARIANTS } from '../constants';
import { DEFAULT_COLUMN_THEMES } from '../constants/componentConfig';

export type ColumnTheme = {
  bg: string;
  border: string;
  text: string;
  badge: string;
  icon: string;
  label: string;
  button: string;
  swatch: string;
  customHex?: string; // Optional custom hex override
};

const DEFAULT_THEME = COLUMN_COLOR_VARIANTS.slate as ColumnTheme;

export const getColumnTheme = (id: string, color?: string): ColumnTheme => {
  // 1. Check if ID maps to a default theme (todo, done, etc)
  const defaultThemeKey = DEFAULT_COLUMN_THEMES[id as keyof typeof DEFAULT_COLUMN_THEMES];
  if (defaultThemeKey && defaultThemeKey in COLUMN_COLOR_VARIANTS) {
      return COLUMN_COLOR_VARIANTS[defaultThemeKey]!;
  }

  // 2. Check if color is a valid semantic semantic key
  if (color && color in COLUMN_COLOR_VARIANTS) {
    return COLUMN_COLOR_VARIANTS[color]!;
  }

  // 3. Check if color is a hex code
  if (color?.startsWith('#')) {
      // Return a "custom" theme that relies on inline styles or generic classes + hex
      // We use 'slate' as a safer base for classes that can't be purely inline styled easily
      return {
          ...DEFAULT_THEME, 
          customHex: color
      };
  }
  
  return DEFAULT_THEME;
};
