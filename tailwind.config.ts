import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'pcd-purple': '#470067',
        'pcd-purple-dark': '#2D0041',
        'pcd-purple-light': '#6A0594',
        'pcd-yellow': '#FDD700',
        'pcd-yellow-hover': '#E0BE00',
        'pcd-white': '#FFFFFF',
        'pcd-cream': '#FAF9F6',
      },
      fontFamily: {
        creato: ['var(--font-creato)', 'sans-serif'],
        space: ['var(--font-space)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
