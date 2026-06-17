/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F2EB',
        primary: '#5FA7B5',
        secondary: '#E8A17E',
        textDark: '#333333',
        card: {
          cream: '#FFF9EB',
          mint: '#D0EAE4',
          coral: '#F7C6B7',
          peach: '#FEE0C2',
          blue: '#C7DFEE',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      maxWidth: {
        'container': '1200px',
      }
    },
  },
  plugins: [],
}
