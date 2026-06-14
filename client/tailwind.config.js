/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        navy: {
          950: "#0A0F1E",
          900: "#0D1426",
          800: "#111827",
          700: "#1E2A3B",
          600: "#243044",
        },
        brand: {
          blue: "#2563EB",
          violet: "#7C3AED",
          cyan: "#06B6D4",
        },
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.15) 100%)",
      },
    },
  },
  plugins: [],
};
