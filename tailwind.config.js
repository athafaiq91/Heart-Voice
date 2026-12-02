/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
      colors: {
        canvas: "var(--hv-canvas)",
        surface: "var(--hv-surface)",
        "surface-alt": "var(--hv-surface-alt)",
        ink: "var(--hv-ink)",
        "ink-muted": "var(--hv-ink-muted)",
        line: "var(--hv-line)",
        brand: {
          DEFAULT: "#be123c",
          hover: "#9f1239",
        },
        ekg: "var(--hv-ekg)",
      },
    },
  },
  plugins: [],
};
