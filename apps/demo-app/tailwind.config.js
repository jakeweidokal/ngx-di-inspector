/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{html,ts,css}',
    '../../packages/core/src/**/*.{html,ts}',
    '../../packages/core/dist/**/*.js',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
