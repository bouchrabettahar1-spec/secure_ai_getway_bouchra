import containerQueries from '@tailwindcss/container-queries';

const sans = ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'];

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* ---- passerelle / journaux ---- */
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
        },
        surface: {
          DEFAULT: '#f0f4f9', // systeme (bg-surface, bg-surface/90, border-surface)
          canvas: '#eef2f7', // passerelle (palette conservée, non utilisée dans le contenu)
          panel: '#f2f5f9',
          card: '#f4f7fb',
          sunken: '#e5ebf3',
          well: '#e9eef5',
        },

        /* ---- regles : valeurs conflictuelles, clés distinctes (D1) ---- */
        'rules-primary': '#4f46e5',
        'rules-on-surface': '#232733',
        'rules-on-surface-variant': '#5a6275',

        /* ---- systeme (Material-like) : noms d'origine ---- */
        'on-primary': '#ffffff',
        'surface-container': '#e2e4ea',
        'on-secondary-container': '#585a68',
        'on-primary-fixed': '#1e1b4b',
        'on-surface': '#1e293b',
        'surface-container-highest': '#d6d8de',
        'surface-tint': '#6366f1',
        'on-primary-fixed-variant': '#4338ca',
        'inverse-primary': '#a5b4fc',
        'on-tertiary-fixed': '#2e1065',
        background: '#e8eaf0',
        'secondary-fixed': '#d8dae6',
        'surface-container-high': '#dcdee4',
        'on-tertiary-container': '#3b1f63',
        error: '#dc2626', // identique dans regles et systeme
        primary: '#6366f1',
        'error-container': '#fee2e2',
        'primary-fixed': '#e0e2ff',
        'tertiary-container': '#a78bfa',
        outline: '#8a8c9a',
        'on-tertiary': '#ffffff',
        'on-surface-variant': '#64748b',
        'on-background': '#2e3040',
        'on-primary-container': '#e0e2ff',
        'surface-dim': '#d4d6dc',
        'tertiary-fixed': '#ede9fe',
        'surface-bright': '#edeef4',
        'on-error': '#ffffff',
        'on-error-container': '#991b1b',
        'secondary-fixed-dim': '#b8baca',
        'secondary-container': '#d8dae6',
        'on-secondary-fixed': '#1a1b26',
        'surface-container-lowest': '#f0f2f8',
        'inverse-on-surface': '#e8eaf0',
        'surface-variant': '#dcdee4',
        'tertiary-fixed-dim': '#c4b5fd',
        'primary-container': '#818cf8',
        'on-secondary-fixed-variant': '#404252',
        'outline-variant': '#d0d2dc',
        'on-tertiary-fixed-variant': '#5b21b6',
        'primary-fixed-dim': '#a5b4fc',
        secondary: '#6c6e7e',
        'on-secondary': '#ffffff',
        'surface-container-low': '#e5e7ed',
        'inverse-surface': '#2e3040',
        tertiary: '#7c3aed', // identique dans regles et systeme
      },
      /* borderRadius : volontairement NON surchargé (le systeme redéfinissait
         DEFAULT/lg/xl ; ses classes sont migrées vers les valeurs Tailwind exactes). */
      fontFamily: {
        sans,
        headline: sans,
        display: sans,
        body: sans,
        label: sans,
        // `mono` reste le défaut Tailwind (journaux) ; regles utilise font-jetbrains (D5)
        jetbrains: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'silk-raised': '6px 6px 14px rgba(166, 178, 196, 0.45), -6px -6px 14px rgba(255, 255, 255, 0.95)',
        'silk-sm': '3px 3px 8px rgba(166, 178, 196, 0.35), -3px -3px 8px rgba(255, 255, 255, 0.9)',
        'silk-inset': 'inset 3px 3px 6px rgba(166, 178, 196, 0.4), inset -3px -3px 6px rgba(255, 255, 255, 0.9)',
        'silk-inset-sm': 'inset 2px 2px 4px rgba(166, 178, 196, 0.35), inset -2px -2px 4px rgba(255, 255, 255, 0.9)',
        'silk-accent': '4px 4px 12px rgba(99, 102, 241, 0.35), -2px -2px 8px rgba(255, 255, 255, 0.8)',
        'silk-emerald': '4px 4px 12px rgba(16, 185, 129, 0.3), -2px -2px 8px rgba(255, 255, 255, 0.8)',
      },
    },
  },
  plugins: [containerQueries],
};
