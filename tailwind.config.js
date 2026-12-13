/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js,ts,jsx,tsx}"],
  theme: { extend: {
    colors: { serenity: {
      forest: "#17211B", paper: "#F1EFE6", surface: "#FBFAF5", mutedPaper: "#E8E7DC",
      volt: "#D9FB62", coral: "#E47A5F", moss: "#A8B2A4", muted: "#58635A",
      deep: "#0E1510", deep2: "#223129", line: "#D9DED3"
    }},
    fontFamily: {
      display: ['ui-serif','Georgia','Iowan Old Style','Palatino Linotype','serif'],
      sans: ['system-ui','-apple-system','BlinkMacSystemFont','Segoe UI','sans-serif'],
      mono: ['ui-monospace','SFMono-Regular','Menlo','Monaco','Consolas','monospace']
    },
    borderRadius: { brand: '24px', card: '18px', pill: '9999px' },
    boxShadow: { soft: '0 24px 70px rgba(23,33,27,.10)' }
  }}, plugins: []
};
