/** @type {import('tailwindcss').Config} */
export const content = ["./src/**/*.{js,jsx,ts,tsx}"];
export const theme = {
  extend: {
    colors: {
      mint_green: {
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

      EpilogueMedium: ["Epilogue-Medium", "sans-serif"],
      EpilogueRegular: ["Epilogue-Regular", "sans-serif"],

      SuitMedium: ["Suit-Medium", "sans-serif"],
      SuitRegular: ["Suit-Regular", "sans-serif"],
    },
  },
  backgroundSize: {
    1: "0%",
    100: "100%",
  },
};
export const plugins = [];
