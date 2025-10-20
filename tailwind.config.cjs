/**** Tailwind Config for Futuristic Portfolio ****/
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          deep: 'var(--bg-deep)',
          surface: 'var(--bg-surface)',
        },
        neon: {
          primary: 'var(--neon-primary)'
        },
        accent: {
          warm: 'var(--accent-warm)'
        },
        text: {
          muted: 'var(--muted-text)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'ui-sans-serif', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans', 'Apple Color Emoji', 'Segoe UI Emoji'],
        heading: ['Poppins', 'Inter', 'system-ui'],
        mono: ['Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco']
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(0,245,255,0.45), 0 0 24px rgba(0,245,255,0.18)'
      }
    }
  },
  plugins: [
  ],
};
