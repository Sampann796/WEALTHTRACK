/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: { colors: { slateblue: "#2F4454", burgundy: "#2E151B", rose: "#DA7B93", teal: "#376E6F", deepteal: "#1C3334" }, fontFamily: { sans: ["Plus Jakarta Sans", "sans-serif"], display: ["Jost", "sans-serif"] }, boxShadow: { soft: "0 12px 36px rgba(28,51,52,.08)" } } },
  plugins: []
};
