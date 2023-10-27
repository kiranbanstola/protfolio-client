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
      CGblack: ["CabinetGrotesk-Black", "sans-serif"],
      CGextrabold: ["CabinetGrotesk-ExtraBold", "sans-serif"],

      GTregular: ["GTWalsheimPro-Regular", "sans-serif"],
      GTmedium: ["GTWalsheimPro-Medium", "sans-serif"],
      GTmediumoblique: ["GTWalsheimPro-MediumOblique", "sans-serif"],
      GTblack: ["GTWalsheimPro-Black", "sans-serif"],
      GTbold: ["GTWalsheimPro-Bold", "sans-serif"],
      GTultrabold: ["GTWalsheimPro-UltraBold", "sans-serif"],
    },
  },
  backgroundSize: {
    1: "0%",
    100: "100%",
  },
};
export const plugins = [];
