// tailwind.config.cjs
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '375px',
      md: '768px',
      lg: '1920px',
    },
    extend: {
      colors: {
        grey6: '#121212',
        
        pink1:"#FCFAF2",
        pink2: '#FFC6AD',
        pink3:"#F7EEE3",
        pink5:'#EE9BA2',

        white: '#ffffff',
        
        brown:"#724C31",
        brown5:"#382314"
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
        moserat: ['Monserat', 'sans-serif'],
      },
      fontWeight: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
      },
      
    },
  },
  plugins: [require('@tailwindcss/aspect-ratio'), '@tailwindcss/line-clamp'],
};
