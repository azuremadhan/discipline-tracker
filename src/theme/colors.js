// Design tokens for 60-Day Discipline Tracker
// Primary purple gradient, orange accent, soft lavender background, neutral tones

export const colors = {
  // Primary purple gradient
  primary: {
    light: '#9B7FE6',
    DEFAULT: '#7B5CFF',
    dark: '#5B3CE6',
  },
  
  // Purple gradient as array for CSS
  gradient: {
    primary: 'linear-gradient(135deg, #9B7FE6 0%, #7B5CFF 50%, #5B3CE6 100%)',
    primaryHorizontal: 'linear-gradient(90deg, #9B7FE6 0%, #7B5CFF 50%, #5B3CE6 100%)',
  },
  
  // Orange accent
  accent: {
    DEFAULT: '#FF8C42',
    light: '#FFB07A',
    dark: '#E67326',
  },
  
  // Soft lavender background
  background: {
    lavender: '#F5F3FF',
    lavenderLight: '#F8F6FF',
    lavenderDark: '#EDE9FE',
  },
  
  // Neutral tones
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  
  // Semantic colors
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
  
  // Text colors
  text: {
    primary: '#171717',
    secondary: '#525252',
    muted: '#737373',
    light: '#FAFAFA',
  },
  
  // Border
  border: {
    light: '#E5E5E5',
    DEFAULT: '#D4D4D4',
    dark: '#A3A3A3',
  },
};

export default colors;
