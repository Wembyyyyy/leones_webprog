/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Impact', 'Haettenschweiler', "'Arial Narrow Bold'", 'sans-serif'],
        body: ['Trebuchet MS', 'Verdana', 'sans-serif']
      }
    }
  },
  plugins: []
};
