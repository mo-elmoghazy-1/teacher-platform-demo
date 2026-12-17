// Shared design tokens for the static mockups (mirrors DESIGN.md).
// The real app will copy these into tailwind.config.ts.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: { 50: '#E8F3EE', 100: '#CFE7DC', 600: '#0E7D5A', 700: '#0B6E4F', 800: '#085A40' },
        ink: { DEFAULT: '#1C1A17', muted: '#6B675F' },
        line: '#E7E5DF',
        canvas: '#FAFAF7',
        ok: { DEFAULT: '#15803D', soft: '#E7F5EC' },
        warn: { DEFAULT: '#B45309', soft: '#FDF3E7' },
        bad: { DEFAULT: '#B91C1C', soft: '#FBEAEA' },
      },
      fontFamily: { sans: ['"IBM Plex Sans Arabic"', 'Tahoma', 'sans-serif'] },
      borderRadius: { card: '12px' },
    },
  },
};
