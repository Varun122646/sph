import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0B0C",
          900: "#0B0B0C",
          800: "#141416",
          700: "#1C1C1F",
          600: "#26262A",
        },
        bone: {
          DEFAULT: "#F6F1E7",
          50: "#FBF8F2",
          100: "#F6F1E7",
          200: "#EEE5D2",
          300: "#E1D4B6",
        },
        mustard: {
          DEFAULT: "#C8A24B",
          50: "#FBF6E8",
          100: "#F3E6BD",
          200: "#E7CE85",
          300: "#D8B45F",
          400: "#C8A24B",
          500: "#B58A36",
          600: "#8E6A24",
          700: "#6B4F19",
        },
        gold: {
          soft: "#D9BE7A",
          warm: "#B79154",
          deep: "#7A5A22",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.32em",
      },
      maxWidth: {
        editorial: "1320px",
      },
      animation: {
        "fade-up": "fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fadeIn 1.2s ease-out forwards",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 2.4s ease-in-out infinite",
        "slow-zoom": "slowZoom 14s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        slowZoom: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
      },
      backgroundImage: {
        "noise":
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
      },
    },
  },
  plugins: [],
};

export default config;
