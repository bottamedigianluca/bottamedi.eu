// Vuoto di proposito: Tailwind 4 gira come plugin Vite, non via PostCSS.
// Senza questo file Astro eredita il postcss.config del sito React
// (Tailwind 3) e fallisce sulla sintassi v4.
export default { plugins: {} }
