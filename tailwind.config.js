/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}', // пути к твоим файлам с tailwind-классами
  ],
  theme: {
    extend: {
      screens: {
        xxs: '320px',
        xs: '360px',
        'sm-md': '480px',
        '3xl': '1920px',
        'max-xs': { max: '359px' },
        'max-sm': { max: '639px' },
        'max-md': { max: '767px' },
      },
    },
  },
  plugins: [require('@tailwindcss/line-clamp')],
};
