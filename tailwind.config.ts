import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'pink-pastel': '#FFB6D9',
        'mint-blue': '#B6E5D8',
        'soft-pink': '#FFE5F1',
        'soft-blue': '#E5F5FF',
      },
      borderRadius: {
        'xl': '1.5rem',
        '2xl': '2rem',
      },
      backgroundImage: {
        'gradient-pastel': 'linear-gradient(135deg, #FFB6D9 0%, #B6E5D8 100%)',
        'gradient-pink': 'linear-gradient(135deg, #FFB6D9 0%, #FF8CC8 100%)',
      },
    },
  },
  plugins: [],
};
export default config;


