/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{html,ts,css}',
    '../../packages/overlay/src/**/*.{html,ts}',
    '../../packages/overlay/dist/**/*.js',
    '../../packages/core/src/**/*.{html,ts}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
