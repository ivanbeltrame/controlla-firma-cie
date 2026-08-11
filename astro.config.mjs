// @ts-check
import { defineConfig } from "astro/config";
import basicSsl from "@vitejs/plugin-basic-ssl";

// https://astro.build/config
export default defineConfig({
  site: "https://controlla-firma-cie.ivanbeltrame.com",
  output: "static",
  trailingSlash: "never",
  build: {
    format: "file",
    assets: "assets",
  },
  vite: {
    plugins: [basicSsl()],
    server: {
      https: true,
    },
  },
});
