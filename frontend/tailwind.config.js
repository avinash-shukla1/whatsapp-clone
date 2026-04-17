/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'whatsapp-dark': '#111b21',
        'whatsapp-darker': '#0a0e11',
        'whatsapp-light': '#2a2f32',
        'whatsapp-green': '#00a884',
      },
      backgroundColor: {
        'whatsapp-dark': '#111b21',
        'whatsapp-darker': '#0a0e11',
      },
    },
  },
}
