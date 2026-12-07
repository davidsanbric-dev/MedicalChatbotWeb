import { create } from 'zustand';

/**
 * Light or dark, as on the developer's portfolio (davieldev.com): the system's
 * preference until the visitor picks one, then their pick. index.html sets the
 * `dark` class before the first paint from the same rules, so nothing flashes.
 */
export type Theme = 'light' | 'dark';

const KEY = 'theme';
const DARK = '(prefers-color-scheme: dark)';

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null; // storage blocked (private mode): follow the system
  }
}

const systemTheme = (): Theme => (window.matchMedia(DARK).matches ? 'dark' : 'light');

function apply(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
}

interface ThemeState {
  theme: Theme;
  /** True once the visitor has chosen; until then the theme follows the system. */
  chosen: boolean;
  toggle: () => void;
}

export const useThemeStore = create<ThemeState>()((set, get) => ({
  theme: storedTheme() ?? systemTheme(),
  chosen: storedTheme() !== null,
  toggle: () => {
    const theme: Theme = get().theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // not persisted, still applied for this visit
    }
    apply(theme);
    set({ theme, chosen: true });
  },
}));

apply(useThemeStore.getState().theme);

window.matchMedia(DARK).addEventListener('change', () => {
  if (useThemeStore.getState().chosen) return;
  const theme = systemTheme();
  apply(theme);
  useThemeStore.setState({ theme });
});

export const useTheme = () => useThemeStore((s) => s.theme);
