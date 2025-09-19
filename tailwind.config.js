/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/video_index.html",
    "./src/config.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'avalors': ['AvalorsPersonalUseOnly', 'sans-serif'],
        'astro': ['ndastroneer', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('src/assets/bg_image.png')",
        'custom-bg': "url('/public/background.png')",
      }
    },

  },
}