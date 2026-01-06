/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1E40AF', // A deep blue
        'secondary': '#4B5563', // A cool gray
        'accent': '#10B981', // A vibrant green
        'background': '#F3F4F6', // A light gray for backgrounds
        'surface': '#FFFFFF', // For cards and surfaces
      }
    },
  },
  plugins: [],
}
