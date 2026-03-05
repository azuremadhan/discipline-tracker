# 60-Day Discipline Tracker - Specification

## Design Tokens

### Colors

```css
/* Primary */
--color-primary: #6366F1;        /* Indigo */
--color-primary-hover: #4F46E5;
--color-primary-light: #A5B4FC;

/* Secondary */
--color-secondary: #10B981;       /* Emerald */
--color-secondary-hover: #059669;

/* Accent */
--color-accent: #F59E0B;         /* Amber */
--color-accent-hover: #D97706;

/* Neutrals */
--color-bg-primary: #0F172A;      /* Slate 900 */
--color-bg-secondary: #1E293B;   /* Slate 800 */
--color-bg-card: #334155;        /* Slate 700 */
--color-bg-hover: #475569;       /* Slate 600 */

--color-text-primary: #F8FAFC;   /* Slate 50 */
--color-text-secondary: #94A3B8; /* Slate 400 */
--color-text-muted: #64748B;     /* Slate 500 */

--color-border: #475569;         /* Slate 600 */

/* Status */
--color-success: #22C55E;
--color-warning: #EAB308;
--color-error: #EF4444;

/* Streak Colors */
--color-streak-fire: #F97316;
--color-streak-gold: #FBBF24;
```

### Typography

```css
/* Font Families */
--font-display: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;

/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */

/* Font Weights */
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;

/* Line Heights */
--leading-tight: 1.25;
--leading-normal: 1.5;
--leading-relaxed: 1.625;
```

### Spacing

```css
/* Base: 4px */
--space-0-5: 0.125rem;   /* 2px */
--space-1: 0.25rem;      /* 4px */
--space-1-5: 0.375rem;   /* 6px */
--space-2: 0.5rem;       /* 8px */
--space-2-5: 0.625rem;   /* 10px */
--space-3: 0.75rem;      /* 12px */
--space-3-5: 0.875rem;   /* 14px */
--space-4: 1rem;        /* 16px */
--space-5: 1.25rem;     /* 20px */
--space-6: 1.5rem;      /* 24px */
--space-8: 2rem;        /* 32px */
--space-10: 2.5rem;     /* 40px */
--space-12: 3rem;       /* 48px */
--space-16: 4rem;       /* 64px */
--space-20: 5rem;       /* 80px */
```

### Border Radius

```css
--radius-none: 0;
--radius-sm: 0.125rem;   /* 2px */
--radius-md: 0.375rem;   /* 6px */
--radius-lg: 0.5rem;     /* 8px */
--radius-xl: 0.75rem;   /* 12px */
--radius-2xl: 1rem;     /* 16px */
--radius-full: 9999px;
```

### Shadows

```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
--shadow-glow: 0 0 20px rgb(99 102 241 / 0.3);
```

### Transitions

```css
--transition-fast: 150ms ease;
--transition-base: 200ms ease;
--transition-slow: 300ms ease;
--transition-spring: 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
```

### Z-Index

```css
--z-dropdown: 1000;
--z-sticky: 1020;
--z-modal: 1030;
--z-tooltip: 1040;
```

## Project Structure

```
discipline-tracker/
├── src/
│   ├── components/      # Reusable UI components
│   ├── screens/         # Page-level components
│   ├── assets/          # Static assets (images, fonts)
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── routes/          # Router configuration
│   ├── App.jsx          # Root component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Public assets
├── .env                 # Environment variables
├── package.json
├── vite.config.js
└── SPEC.md              # This file
```
