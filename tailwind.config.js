/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          main: "#EB2151",
          light: "#FCE8ED",
          dark: "#80283C",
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
        psblack: ["Product-Sans-Black", "sans-serif"],
        psbold: ["Product-Sans-Bold", "sans-serif"],
        psmedium: ["Product-Sans-Medium", "sans-serif"],
        psregular: ["Product-Sans-Regular", "sans-serif"],
        pslight: ["Product-Sans-Light", "sans-serif"],
        psthin: ["Product-Sans-Thin", "sans-serif"],
      },
    },
  },
  plugins: [],
};
