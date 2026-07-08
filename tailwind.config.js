/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0B0E14",
        surface: "#11151D",
        surface2: "#161B26",
        line: "#1F2630",
        ink: "#E2E8F0",
        muted: "#8B95A7",
        bronze: "#A8674A",
        silver: "#9FB0C2",
        gold: "#F2B33D",
        teal: "#5EEAD4",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
