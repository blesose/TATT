/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
screens: {
      sm: "640px",
      // => @media (min-width: 640px) { ... }

      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "1024px",
      // => @media (min-width: 1024px) { ... }

      xl: "1280px",
      // => @media (min-width: 1280px) { ... }

      "2xl": "1536px",
      // => @media (min-width: 1536px) { ... }
    },
  colors: {
    //  primaryblue: "#3E8CFF",
    //  white: "#FFFFFF",
    //  bgblack: "#2C2C3A",
      grey: "#C1C2CD",
      black: "#00000",
    //  tobnavbarblack: " #2B2D42",
    //  cardsizecolor: " #2B2D42",
      green: "#33CC99",
    //  warningorange: "#FFA94D",
      red: "#FF5C5C",
      yellow: "#FFFF00",
    deepgreen: "#2B463C",
    olive: "#688F48",
    pastelgreen: "#B1D182",
    lightcream: "#F4F1E9",
    orange: "#EE6C29"


  },
 
  },
  
  plugins: [],
}

