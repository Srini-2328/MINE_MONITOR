/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mining: {
          dark: '#1e3a5f',
          primary: '#2563eb',
          light: '#3b82f6',
          accent: '#0ea5e9'
        }
      }
    },
  },
  plugins: [],
}
