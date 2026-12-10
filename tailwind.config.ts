import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#0a0e1a", panel: "#12192b", accent: "#4b8bff" } } },
  plugins: []
};
export default config;
