/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          main: "#EB2151",
          light: "#ffe3e6",
          dark: "#c50b3b",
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
  },
  plugins: [],
};
