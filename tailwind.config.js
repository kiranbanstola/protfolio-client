/** @type {import('tailwindcss').Config} */
export const content = ["./src/**/*.{js,jsx,ts,tsx}"];
export const theme = {
  extend: {
    colors: {
      primary: {
        main: "#002612",
        hover: "#001f0f",
        active: "#0C0F0D",
      },
      accent: {
        main: "#14CF93",
        hover: "#42E1AC",
      },
      content: {
        primary: "#0C0F0D",
        secondary: "#454746",
        tertiary: "#6B6B6B",
      },
      border: {
        primary: "#0E0F0C",
      },
      background: {
        neutral: "#ffffff",
        code: "#003319",
        default: "#EBEFED",
        hover: "#DEE5E1",
        active: "#D1DAD5",
      },
      shade: {
        white: "#ffffff",
        black: "#0C0F0D",
      },
    },
    fontFamily: {
      MessinaSansRegular: ["MessinaSans-Regular", "sans-serif"],
      MessinaSansLight: ["MessinaSans-Light", "sans-serif"],
      MessinaSansBlack: ["MessinaSans-Black", "sans-serif"],
      MessinaSansBold: ["MessinaSans-Bold", "sans-serif"],
      MessinaSansSemibold: ["MessinaSans-SemiBold", "sans-serif"],
      MessinaSansBook: ["MessinaSans-Book", "sans-serif"],
    },
  },
  backgroundSize: {
    1: "0%",
    100: "100%",
  },
};
export const plugins = [];
