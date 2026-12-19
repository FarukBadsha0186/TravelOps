// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0c1730",          // header bg (tomar 1st page: bg-[#0c1730])
        "navy-light": "#182643",  // agency switcher bg
        "navy-hover": "#1b2a48",  // nav hover bg
        primary: {
          DEFAULT: "#1d4ed8",     // blue-700 (tomar code: bg-blue-700)
          hover: "#1e40af",       // blue-800
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;