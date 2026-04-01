import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#f6f7f8",
          100: "#ede8df",
        },
        ink: {
          900: "#1a1a2e",
          700: "#2d2d44",
          600: "#4a4a5a",
          500: "#6b6b7a",
        },
        tide: {
          600: "#006ca5",
          700: "#005a8a",
        },
      },
      fontFamily: {
        display: ["Cormorant Infant", "Georgia", "serif"],
        "display-unicase": ["Cormorant Unicase", "Georgia", "serif"],
        "display-upright": ["Cormorant Upright", "Georgia", "serif"],
      },
      borderRadius: {
        DEFAULT: "4px",
        sm: "4px",
        md: "4px",
        lg: "4px",
        xl: "4px",
        "2xl": "4px",
        full: "4px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(26,26,46,0.08)",
        "card-hover": "0 4px 16px rgba(26,26,46,0.12)",
      },
      maxWidth: {
        "7xl": "1152px",
      },
    },
  },
  plugins: [],
};

export default config;
