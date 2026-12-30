import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // DATABASE: sends /api requests to the server in the /server folder
  server: { proxy: { "/api": "http://127.0.0.1:3001" } },
});