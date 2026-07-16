import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"], theme:{extend:{colors:{roseGold:"#B76E79",champagne:"#F7E7CE",nude:"#E8CFC0"},boxShadow:{luxury:"0 20px 60px rgba(79,32,48,.14)"}}},plugins:[] } satisfies Config;
