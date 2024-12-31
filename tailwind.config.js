/** @type {import('tailwindcss').Config} */
export const content = ["./src/**/*.{js,jsx,ts,tsx}"];
export const theme = {
  extend: {
    keyframes: {
      revealBottom: {
        "0%": { transform: "translateY(100%)", opacity: "0" },
        "100%": { transform: "translateY(0)", opacity: "1" },
      },
      slideOut: {
        "0%": { transform: "translateX(0)" },
        "100%": { transform: "translateX(100%)" },
      },
      slideLeft: {
        "0%": { transform: "translateX(0)" },
        "100%": { transform: "translateX(-100%)" },
      },
      slideRight: {
        "0%": { transform: "translateX(0)" },
        "100%": { transform: "translateX(100%)" },
      },
    },
    animation: {
      "reveal-bottom": "revealBottom 0.6s ease-out forwards",
      "slide-out": "slideOut 1s ease-out",
      "slide-left": "slideLeft 2s ease-out forwards",
      "slide-right": "slideRight 2s ease-out forwards",
    },
    colors: {
      primary: {
        100: "#f9fff6",
        200: "#e8fedf",
        300: "#d7fec8",
        400: "#c6efb6",
        500: "#abd799",
        600: "#89ae79",
        700: "#7d9374",
        800: "#6b7e62",
        900: "#1F4B2C",
      },

      neutral: {
        25: "#fafafa",
        50: "#f5f5f5",
        100: "#f0f0f0",
        200: "#e3e3e3",
        300: "#cfcfcf",
        400: "#b5b5b5",
        500: "#858585",
        600: "#696969",
        700: "#474747",
        800: "#2c2c2c",
        900: "#1b1b1b",
      },

      base: {
        white: "#ffffff",
        black: "##0000",
      },
    },
    fontFamily: {
      AlaskaVariable: ["Alaska-Variable", "sans-serif"],

      Inter: ["Inter-Variable", "sans-serif"],

      rebound: ["Rebound-Regular", "sans-serif"],
      reboundsemibold: ["Rebound-Semibold", "sans-serif"],
      reboundbold: ["Rebound-Bold", "sans-serif"],
    },
  },
  backgroundSize: {
    1: "0%",
    100: "100%",
  },
};
export const plugins = [];
