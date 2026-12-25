import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#10233f", navy: "#102b4e", cloud: "#eef4fb", mint: "#dff7ec" }, boxShadow: { soft: "0 12px 35px rgba(16,35,63,.08)" } } },
  plugins: []
};
export default config;
