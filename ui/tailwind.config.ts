import type { Config } from "tailwindcss";

const config: Config = {
  important: true,

  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{js,ts,jsx,tsx,mdx}"],

  theme: {
    extend: {},
  },

  plugins: [],
};

export default config;
