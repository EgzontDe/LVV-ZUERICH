import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Libraries change rarely: separate files, so the phone keeps them cached after an app update.
        manualChunks: {
          react: ["react", "react-dom"],
          supabase: ["@supabase/supabase-js"],
          icons: ["lucide-react"],
          qrcode: ["qrcode"],
        },
      },
    },
    chunkSizeWarningLimit: 700,
  },
});
