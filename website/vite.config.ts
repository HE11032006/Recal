import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    watch: {
      ignored: ["**/public/**", "**/*.mp4", "**/*.webm", "**/*.bin"],
    },
  },
});
