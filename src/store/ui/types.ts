export type ThemeMode = 'light' | 'dark' | 'system';

export type UIStore = {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
};
