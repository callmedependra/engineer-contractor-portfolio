/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0F4C81",   /* navy */
          accent: "#FF7A00",    /* construction orange */
          light: "#F1F5F9"
        }
      }
    },
  },
  plugins: [],
}
