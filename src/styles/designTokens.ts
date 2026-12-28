/**
 * ParsiKit Official Design System Tokens
 * Design Owner & Creator: Ali Kamrani (MRThugh)
 *
 * Synced with CSS custom properties in src/index.css.
 * Light Mode: Persian Manuscript (warm parchment paper, mineral teal, antique gold)
 * Dark Mode: Persian Night (deep mineral teal surfaces, turquoise highlights, muted brass)
 */

export const SEMANTIC_PALETTES = {
  light: {
    background: '#F6F3EC',
    backgroundSecondary: '#EDE8DC',
    surface: '#FFFFFF',
    surfaceElevated: '#FAF8F3',
    textPrimary: '#1B2622',
    textSecondary: '#4E5E57',
    textMuted: '#667770',
    border: '#DBD4C6',
    borderStrong: '#C2B9A8',
    primary: '#14635D',
    primaryHover: '#0E4D48',
    primarySurface: 'rgba(20, 99, 93, 0.08)',
    accent: '#9E742B',
    accentHover: '#825E21',
    accentSurface: 'rgba(158, 116, 43, 0.1)',
    link: '#14635D',
    focusRing: '#14635D',
    codeBackground: '#0F1B18',
    codeText: '#E6EFEA',
    success: '#216E45',
    successSurface: 'rgba(33, 110, 69, 0.1)',
    warning: '#8C5E12',
    warningSurface: 'rgba(140, 94, 18, 0.1)',
    error: '#A6332E',
    errorSurface: 'rgba(166, 51, 46, 0.1)',
    shadow: '0 2px 10px -2px rgba(27, 38, 34, 0.05), 0 1px 3px 0 rgba(27, 38, 34, 0.04)',
    overlay: 'rgba(27, 38, 34, 0.45)',
  },
  dark: {
    background: '#0B1412',
    backgroundSecondary: '#101C19',
    surface: '#142420',
    surfaceElevated: '#1B2E29',
    textPrimary: '#F0F4EE',
    textSecondary: '#B4C4BC',
    textMuted: '#849B91',
    border: '#283C36',
    borderStrong: '#3B544C',
    primary: '#66C4B6',
    primaryHover: '#88D6CA',
    primarySurface: 'rgba(102, 196, 182, 0.12)',
    accent: '#D7B46A',
    accentHover: '#E7CA88',
    accentSurface: 'rgba(215, 180, 106, 0.12)',
    link: '#66C4B6',
    focusRing: '#66C4B6',
    codeBackground: '#0A1210',
    codeText: '#E6EFEA',
    success: '#76D6A0',
    successSurface: 'rgba(118, 214, 160, 0.12)',
    warning: '#E6C078',
    warningSurface: 'rgba(230, 192, 120, 0.12)',
    error: '#FF8983',
    errorSurface: 'rgba(255, 137, 131, 0.12)',
    shadow: '0 4px 20px -2px rgba(0, 0, 0, 0.42), 0 1px 4px 0 rgba(0, 0, 0, 0.3)',
    overlay: 'rgba(5, 10, 9, 0.72)',
  },
} as const;

export const DESIGN_TOKENS = {
  colors: {
    turquoise: {
      light: '#66C4B6',
      DEFAULT: '#14635D',
      dark: '#0E4D48',
      surface: 'rgba(20, 99, 93, 0.08)',
      glow: 'rgba(20, 99, 93, 0.22)',
    },
    lapis: {
      light: '#2E507A',
      DEFAULT: '#1D3D63',
      dark: '#132842',
    },
    saffron: {
      light: '#D7B46A',
      DEFAULT: '#9E742B',
      dark: '#825E21',
      surface: 'rgba(158, 116, 43, 0.1)',
    },
    parchment: {
      DEFAULT: '#F6F3EC',
      subtle: '#EDE8DC',
      card: '#FFFFFF',
      border: '#DBD4C6',
    },
    ink: {
      DEFAULT: '#1B2622',
      muted: '#4E5E57',
      surface: '#0B1412',
      card: '#142420',
      border: '#283C36',
    },
  },
  typography: {
    fonts: {
      fa: "'Vazirmatn', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      en: "'Plus Jakarta Sans', 'Vazirmatn', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      mono: "'JetBrains Mono', 'Vazirmatn', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    },
  },
  radii: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.25rem',
    '3xl': '1.5rem',
  },
  touchTarget: {
    minHeight: '44px',
    minWidth: '44px',
  },
} as const;
