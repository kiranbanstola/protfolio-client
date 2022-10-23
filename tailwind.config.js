/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-primary" : "#1F5FF6",
        "brand-light" : "#E8EEFC",
        "brand-dark" : "#284280",
        
        "secondary-primary":"#EB2151",
        "secondary-light":"#FCE8ED",
        "secondary-dark":"#80283C",
        
        
        "neutral-100": "#FCFCFC",
        "neutral-200": "#F7F7F8",
        "neutral-300": "#EAEAEB",
        "neutral-400": "#D5D6D7",
        "neutral-500": "#B7B9BD",
        "neutral-600": "#85888E",
        "neutral-700": "#6D7078",
        "neutral-800": "#2F3137",
        "neutral-900": "#1C1D22",
      },
    },
  },
  plugins: [],
};
