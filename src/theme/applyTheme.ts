import { defaultTheme, fonts, type Theme } from './themes';

// Only used by the /ui theme playground so the owner can try colors on their
// own device. The real default lives in themes.ts, not in the browser.
const PREVIEW_KEY = 'ui-theme-preview';

/** Writes a theme's base values as CSS variables on <html>. */
export function applyTheme(theme: Theme): void {
  const root = document.documentElement.style;
  root.setProperty('--brand', theme.brand);
  root.setProperty('--ink', theme.ink);
  root.setProperty('--canvas', theme.canvas);
  root.setProperty('--surface', theme.surface);
  root.setProperty('--line', theme.line);
  root.setProperty('--radius', `${theme.radius}px`);
  root.setProperty('--font', fonts[theme.font].family);
  loadFont(theme.font);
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
