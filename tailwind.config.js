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
        main: "#18F784",
        hover: "#42E18F",
        active: "#21CF75",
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

      neutral: {
        0: "#FFFFFF",
        50: "#F8F8FA",
        100: "#F1F2F5",
        200: "#E9EAEF",
        300: "#DEE0E6",
        400: "#CED1DA",
        500: "#ADB1BD",
        600: "#868A96",
        700: "#494C57",
        800: "#343740",
        900: "#21232A",
      },
    },
    fontFamily: {
      avertabold: ["Averta-Bold", "sans-serif"],
      avertalight: ["Averta-Light", "sans-serif"],
      avertaregular: ["Averta-Regular", "sans-serif"],
      avertasemibold: ["Averta-Semibold", "sans-serif"],
      kalam: ["Kalam", "handwriting"],
    },
  },
  backgroundSize: {
    1: "0%",
    100: "100%",
  },
};
export const plugins = [];
