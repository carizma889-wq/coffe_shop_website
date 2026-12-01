import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/coffe_shop_website/",

  css: {
    preprocessorOptions: {
      scss: { api: "modern-compiler" },
    },
  },
});
