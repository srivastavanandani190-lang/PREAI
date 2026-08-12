/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // This is perfectly placed to force manual toggling
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", 
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        "deep-navy": "#192D5A",
        "deep-navy-hover": "#132244",
        "on-tertiary": "#ffffff", "primary-fixed-dim": "#4862a3", tertiary: "#0f766e", "on-surface": "#0f172a", "surface-container": "#f8fafc", "on-tertiary-fixed-variant": "#115e59", "secondary-fixed": "#bae6fd", "inverse-on-surface": "#f1f5f9", "on-surface-variant": "#475569", "on-tertiary-container": "#ccfbf1", primary: "#004F98", background: "#f8fafc", "secondary-container": "#e0f2fe", "secondary-fixed-dim": "#7dd3fc", "on-primary": "#ffffff", "on-primary-fixed": "#020617", "surface-container-highest": "#e2e8f0", "on-secondary-fixed-variant": "#0369a1", "on-primary-fixed-variant": "#1e3a8a", "surface-container-low": "#ffffff", "inverse-surface": "#1e293b", surface: "#ffffff", "primary-fixed": "#dbeafe", "surface-container-lowest": "#ffffff", "surface-dim": "#cbd5e1", secondary: "#0284c7", "on-background": "#0f172a", "outline-variant": "#cbd5e1", "tertiary-fixed": "#99f6e4", "on-error-container": "#93000a", "error-container": "#ffdad6", "primary-container": "#1e40af", "surface-container-high": "#f1f5f9", "on-secondary-container": "#0c4a6e", "tertiary-container": "#115e59", "inverse-primary": "#93c5fd", "tertiary-fixed-dim": "#5eead4", "on-primary-container": "#eff6ff", "on-error": "#ffffff", outline: "#64748b", "surface-variant": "#f1f5f9", error: "#ba1a1a", "on-secondary": "#ffffff", "surface-bright": "#ffffff", "on-secondary-fixed": "#082f49", "surface-tint": "#2563eb", "on-tertiary-fixed": "#042f2e",
        blue: {
          50: '#e3f2fd',
          100: '#bbdefb',
          200: '#90caf9',
          300: '#64b5f6',
          400: '#42a5f5',
          500: '#2196f3',
          600: '#1E88E5',
          700: '#1976d2',
          800: '#1565c0',
          900: '#0d47a1',
        }
      },
      borderRadius: {
        DEFAULT: "0.25rem", lg: "0.5rem", xl: "0.75rem", full: "9999px"
      },
      spacing: {
        "sidebar-width": "280px", "stack-sm": "8px", gutter: "24px", "container-max": "1440px", "stack-lg": "32px", "stack-md": "16px", "margin-desktop": "40px", "margin-mobile": "16px"
      },
      fontFamily: {
        "headline-lg-mobile": ["Inter", "sans-serif"], 
        "headline-lg": ["Inter", "sans-serif"], 
        "body-md": ["Inter", "sans-serif"], 
        "label-md": ["JetBrains Mono", "monospace"], 
        "headline-md": ["Inter", "sans-serif"], 
        "body-lg": ["Inter", "sans-serif"], 
        "display-lg": ["Inter", "sans-serif"], 
        headline: ["Inter", "sans-serif"], 
        display: ["Inter", "sans-serif"], 
        body: ["Inter", "sans-serif"], 
        label: ["JetBrains Mono", "monospace"]
      },
      fontSize: {
        "headline-lg-mobile": ["28px", {lineHeight: "1.2", fontWeight: "600"}], 
        "headline-lg": ["32px", {lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "600"}], 
        "body-md": ["16px", {lineHeight: "1.5", fontWeight: "400"}], 
        "label-md": ["14px", {lineHeight: "1.2", letterSpacing: "0.02em", fontWeight: "500"}], 
        "headline-md": ["24px", {lineHeight: "1.3", fontWeight: "600"}], 
        "body-lg": ["18px", {lineHeight: "1.6", fontWeight: "400"}], 
        "display-lg": ["48px", {lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700"}]
      },
      // --- NEW: Moved your custom animations into Tailwind ---
      keyframes: {
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(14, 165, 233, 0.4)' },
          '70%': { boxShadow: '0 0 0 6px rgba(14, 165, 233, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(14, 165, 233, 0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 1.5s infinite',
      }
    }
  },
  plugins: [],
}