/**
 * THE place to change the look of the whole platform.
 *
 * A theme is only a handful of base values. Every other shade (hover, soft
 * backgrounds, muted text) is derived from them in src/styles/theme.css with
 * color-mix(), so changing `brand` alone recolors buttons, links, badges,
 * progress bars and the tab bar together.
 *
 * To make a new theme the default: add it to `themes` and set DEFAULT_THEME_ID.
 */

export type FontId = 'ibm-plex' | 'readex' | 'tajawal';

export interface Theme {
  id: string;
  name: string; // Arabic label shown in the theme picker
  brand: string; // main color: buttons, links, active states
  ink: string; // text
  canvas: string; // page background
  surface: string; // cards, inputs
  line: string; // borders
  radius: number; // px, for buttons and inputs (cards get +4)
  font: FontId;
}

export const fonts: Record<FontId, { label: string; family: string; googleParam: string }> = {
  'ibm-plex': { label: 'IBM Plex Sans Arabic', family: '"IBM Plex Sans Arabic"', googleParam: 'IBM+Plex+Sans+Arabic:wght@400;500;600;700' },
  readex: { label: 'Readex Pro', family: '"Readex Pro"', googleParam: 'Readex+Pro:wght@400;500;600;700' },
  tajawal: { label: 'Tajawal', family: '"Tajawal"', googleParam: 'Tajawal:wght@400;500;700' },
};

export const themes: Theme[] = [
  { id: 'lab', name: 'معمل الأحياء', brand: '#0B8AA3', ink: '#0E1C26', canvas: '#F3F7F8', surface: '#FFFFFF', line: '#DCE6EA', radius: 12, font: 'ibm-plex' },
  { id: 'green-ink', name: 'أخضر داكن', brand: '#0B6E4F', ink: '#1C1A17', canvas: '#FAFAF7', surface: '#FFFFFF', line: '#E7E5DF', radius: 8, font: 'ibm-plex' },
  { id: 'nile-teal', name: 'تركواز النيل', brand: '#0F766E', ink: '#15201F', canvas: '#F7FAF9', surface: '#FFFFFF', line: '#E0E7E5', radius: 10, font: 'ibm-plex' },
  { id: 'navy-ink', name: 'كحلي', brand: '#1E3A5F', ink: '#141A22', canvas: '#F8F9FB', surface: '#FFFFFF', line: '#E3E6EB', radius: 8, font: 'ibm-plex' },
  { id: 'clay', name: 'طوبي', brand: '#9A3412', ink: '#1F1712', canvas: '#FBF8F5', surface: '#FFFFFF', line: '#EAE2DA', radius: 6, font: 'readex' },
  { id: 'graphite', name: 'رمادي فحمي', brand: '#27272A', ink: '#18181B', canvas: '#FAFAFA', surface: '#FFFFFF', line: '#E4E4E7', radius: 6, font: 'tajawal' },
];

export const DEFAULT_THEME_ID = 'lab';

export const defaultTheme: Theme = themes.find((t) => t.id === DEFAULT_THEME_ID) ?? themes[0];
