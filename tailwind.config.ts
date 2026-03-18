import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        card: "var(--card)",
        text: "var(--text)",
        muted: "var(--muted)",
        border: "var(--border)",
        accent: "var(--accent)",
        accent2: "var(--accent-2)",
      },
      boxShadow: {
        glass: "0 10px 30px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        mesh: "radial-gradient(circle at top left, rgba(99,102,241,0.22), transparent 28%), radial-gradient(circle at top right, rgba(34,211,238,0.18), transparent 24%), radial-gradient(circle at bottom center, rgba(139,92,246,0.18), transparent 30%)",
      },
    },
  },
  plugins: [],
} satisfies Config;
