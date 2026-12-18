import { defaultTheme, fonts, type Theme } from './themes';

// Only used by the /ui theme playground so the owner can try colors on their
// own device. The real default lives in themes.ts, not in the browser.
const PREVIEW_KEY = 'ui-theme-preview';

/** Writes a theme's base values as CSS variables on <html>. */
export function applyTheme(theme: Theme): void {
  current = theme;
  const dark = isDark();
  document.documentElement.classList.toggle('dark', dark);
  const root = document.documentElement.style;
  root.setProperty('--brand', dark ? lighten(theme.brand) : theme.brand);
  root.setProperty('--ink', dark ? '#E4EDF1' : theme.ink);
  root.setProperty('--canvas', dark ? '#07121B' : theme.canvas);
  root.setProperty('--surface', dark ? '#0E1C27' : theme.surface);
  root.setProperty('--line', dark ? '#1E3140' : theme.line);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#07121B' : theme.brand);
  root.setProperty('--radius', `${theme.radius}px`);
  root.setProperty('--font', fonts[theme.font].family);
  loadFont(theme.font);
}

let current: Theme = defaultTheme;
const MODE_KEY = 'ui-mode';

/** Dark mode: the student's choice on this device, else the phone's setting. */
export function isDark(): boolean {
  try {
    const saved = localStorage.getItem(MODE_KEY);
    if (saved) return saved === 'dark';
  } catch {
    // Storage blocked: follow the device.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export function setDark(dark: boolean): void {
  try { localStorage.setItem(MODE_KEY, dark ? 'dark' : 'light'); } catch { /* ignore */ }
  applyTheme(current);
}

/**
 * Brand color for dark backgrounds. A mid-tone brand already reads on dark and
 * keeps white text on its buttons readable, so only dark brands get lifted.
 */
function lighten(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum >= 0.15 ? hex : `color-mix(in oklab, ${hex} 72%, white)`;
}

/** Adds the Google Fonts stylesheet for a font once. */
function loadFont(id: Theme['font']): void {
  const linkId = `font-${id}`;
  if (document.getElementById(linkId)) return;
  const link = document.createElement('link');
  link.id = linkId;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${fonts[id].googleParam}&display=swap`;
  document.head.appendChild(link);
}

export function loadPreviewTheme(): Theme {
  try {
    const raw = localStorage.getItem(PREVIEW_KEY);
    if (raw) return { ...defaultTheme, ...(JSON.parse(raw) as Partial<Theme>) };
  } catch {
    // Corrupt value: fall back to the default theme.
  }
  return defaultTheme;
}

export function savePreviewTheme(theme: Theme | null): void {
  if (theme) localStorage.setItem(PREVIEW_KEY, JSON.stringify(theme));
  else localStorage.removeItem(PREVIEW_KEY);
}

/** WCAG contrast ratio between two hex colors (1 to 21). */
export function contrastRatio(a: string, b: string): number {
  const lum = (hex: string) => {
    const n = parseInt(hex.replace('#', ''), 16);
    const [r, g, bl] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
