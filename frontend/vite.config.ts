import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev-Proxy: /api -> Spring-Boot-Backend (Port 8080)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { "/api": "http://localhost:8080", "/todo": "http://localhost:8080", "/stop": "http://localhost:8080", "/soccermatch": "http://localhost:8080", "/briefing": "http://localhost:8080" },
  },
});
