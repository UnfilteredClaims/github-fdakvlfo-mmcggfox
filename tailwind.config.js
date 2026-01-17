/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "src/components/Welcome.astro",
    "src/components/ClaimCard.astro",
    "src/components/Header.astro",
    "src/components/Footer.astro",
    "src/components/SeriesNav.astro",
    "src/layouts/Layout.astro",
    "src/pages/index.astro",
    "src/pages/about.astro",
    "src/pages/post.mdx",
    "src/pages/post2.mdx",
 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}