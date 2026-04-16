// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
          primary: '#49225B', // Roxo fundo
          secondary: '#6E3482', // Roxo botões
          accent: '#A56ADB', // Roxo claro (detalhes)
          background: '#F5EBFA', // Lilás clarinho do card
          white: '#FFFFFF',
          text: '#49225B',
          placeholder: '#49225B80',
        },
        fonts: {
          regular: 'Roboto_400Regular',
          medium: 'Roboto_500Medium',
          bold: 'Roboto_700Bold',
        }
    },
  },
  plugins: [],
}