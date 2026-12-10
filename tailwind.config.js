/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        body: ['Outfit', 'sans-serif'],
      },
    },
  },
  // The site already has a complete hand-authored base/reset in src/index.css
  // (its own `* { margin:0; padding:0; box-sizing:border-box; }`, body
  // defaults, heading styles, etc.) predating this install. Tailwind's
  // Preflight would re-reset the same elements and fight those existing
  // rules across every page, not just the one this was added for — so it
  // stays off, and Tailwind is used purely for its utility classes.
  corePlugins: {
    preflight: false,
  },
  plugins: [],
};
