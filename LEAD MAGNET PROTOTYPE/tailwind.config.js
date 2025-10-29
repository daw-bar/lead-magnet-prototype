export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        primary: "#FF6347",
        "primary-light": "#FF7F67",
        "primary-dark": "#E55A3D",
        success: "#10b981", 
        warning: "#dc3545",
        slate: {
          400: "#94A3B8",
          500: "#6B7280",
          600: "#475569",
        },
        gray: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          500: "#6B7280",
          900: "#1E293B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to right, #FF6347, #E55A3D)',
        'gradient-light': 'linear-gradient(to bottom, #F8FAFC, #FFFFFF)',
        'gradient-light-reverse': 'linear-gradient(to bottom, #FFFFFF, #F8FAFC)',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            color: '#1E293B',
            lineHeight: '1.75',
          },
        },
      },
    },
  },
}