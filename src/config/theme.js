// Theme Colors
export const COLORS = {
  // Primary Colors
  PRIMARY: '#2D5A3D',
  PRIMARY_LIGHT: '#3A7350',
  PRIMARY_DARK: '#1E3D29',

  // Secondary Colors
  SECONDARY: '#3A7350',

  // Accent Colors
  ACCENT: '#C5A23C',
  ACCENT_LIGHT: '#D4B455',
  ACCENT_DARK: '#A88A2F',

  // Neon
  NEON: '#39FF14',
  NEON_GLOW: 'rgba(57, 255, 20, 0.3)',

  // Neutral Colors
  WHITE: '#FFFFFF',
  BLACK: '#000000',
  GRAY_LIGHT: '#F5F5F5',
  GRAY: '#808080',
  GRAY_DARK: '#333333',

  // Semantic Colors
  SUCCESS: '#39FF14',
  ERROR: '#FF3131',
  WARNING: '#FFA500',
  INFO: '#00A6FF',
};

// Spacing System (8px base)
export const SPACING = {
  XS: '4px',
  SM: '8px',
  MD: '16px',
  LG: '24px',
  XL: '32px',
  XXL: '48px',
  XXXL: '64px',
};

// Typography
export const TYPOGRAPHY = {
  FONT_FAMILY: {
    PRIMARY: '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", sans-serif',
    SECONDARY: '"Montserrat", sans-serif',
    MONO: '"Fira Code", "Courier New", monospace',
  },
  FONT_SIZE: {
    XS: '0.75rem', // 12px
    SM: '0.875rem', // 14px
    BASE: '1rem', // 16px
    LG: '1.125rem', // 18px
    XL: '1.25rem', // 20px
    '2XL': '1.5rem', // 24px
    '3XL': '1.875rem', // 30px
    '4XL': '2.25rem', // 36px
    '5XL': '3rem', // 48px
    '6XL': '4rem', // 64px
  },
  FONT_WEIGHT: {
    LIGHT: 300,
    NORMAL: 400,
    MEDIUM: 500,
    SEMIBOLD: 600,
    BOLD: 700,
    EXTRABOLD: 800,
  },
  LINE_HEIGHT: {
    TIGHT: 1.2,
    NORMAL: 1.5,
    RELAXED: 1.75,
    LOOSE: 2,
  },
};

// Shadows
export const SHADOWS = {
  SM: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  BASE: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  MD: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  LG: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  XL: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  NEON: '0 0 10px rgba(57, 255, 20, 0.5), 0 0 20px rgba(57, 255, 20, 0.3)',
};

// Border Radius
export const RADIUS = {
  NONE: '0',
  SM: '4px',
  BASE: '8px',
  MD: '12px',
  LG: '16px',
  XL: '24px',
  FULL: '9999px',
};

// Z-Index Scale
export const Z_INDEX = {
  DROPDOWN: 1000,
  STICKY: 1020,
  FIXED: 1030,
  MODAL_BACKDROP: 1040,
  MODAL: 1050,
  POPOVER: 1060,
  TOOLTIP: 1070,
};

// Transitions
export const TRANSITIONS = {
  FAST: 'all 0.15s ease-in-out',
  BASE: 'all 0.3s ease-in-out',
  SLOW: 'all 0.5s ease-in-out',
};

// Gradients
export const GRADIENTS = {
  PRIMARY: 'linear-gradient(135deg, #2D5A3D 0%, #3A7350 100%)',
  GOLD: 'linear-gradient(135deg, #C5A23C 0%, #D4B455 100%)',
  DARK: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
  NEON: 'linear-gradient(135deg, #39FF14 0%, #2DD60A 100%)',
};

const theme = {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  SHADOWS,
  RADIUS,
  Z_INDEX,
  TRANSITIONS,
  GRADIENTS,
};

export default theme;
