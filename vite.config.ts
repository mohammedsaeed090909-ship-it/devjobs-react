import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api/jobs": {
        target: "https://himalayas.app",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/jobs/, "/jobs/api"),
      },
    },
  },
});