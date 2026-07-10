/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#121212",
        subtle: "#181818",
        border: "#2a2a2a",
        fg: {
          default: "#ffffff",
          muted: "#b3b3b3",
        },
        accent: "#1db954",
        success: "#1ed760",
        danger: "#e91429",
        attention: "#ffa42b",
      },
      fontFamily: {
        sans: [
          "-apple-system", "BlinkMacSystemFont", "Segoe UI",
          "Helvetica", "Arial", "sans-serif",
        ],
        display: [
          "Sora", "-apple-system", "BlinkMacSystemFont", "Segoe UI",
          "Helvetica", "Arial", "sans-serif",
        ],
        serif: [
          '"Times New Roman"', "Times", "Georgia", "serif",
        ],
        arial: [
          "Arial", "Helvetica", "sans-serif",
        ],
      },
      borderRadius: {
        DEFAULT: "8px",
      },
      keyframes: {
        "notif-in": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "notif-in": "notif-in 0.25s ease-out",
      },
    },
  },
  plugins: [],
}
