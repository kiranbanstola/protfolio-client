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
      CGbold: ["CabinetGrotesk-Bold", "sans-serif"],
      CGebold: ["CabinetGrotesk-EBold", "sans-serif"],
      CGmedium: ["CabinetGrotesk-Medium", "sans-serif"],
      CGregular: ["CabinetGrotesk-Regular", "sans-serif"],
      avertablack: ["Averta-Black", "sans-serif"],
      avertabold: ["Averta-Bold", "sans-serif"],
      avertasemibold: ["Averta-Semibold", "sans-serif"],
      avertaregular: ["Averta-Regular", "sans-serif"],
      avertalight: ["Averta-Light", "sans-serif"],
    },
  },
  backgroundSize: {
    1: "0%",
    100: "100%",
  },
};
export const plugins = [];
