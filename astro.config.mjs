// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// Sem domínio próprio: na Vercel usamos a URL de produção do projeto
// (variável de sistema VERCEL_PROJECT_PRODUCTION_URL) para canonical/OG.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

// Static output (default) — deploy direto na Vercel sem adapter.
export default defineConfig({
  site: vercelUrl ? `https://${vercelUrl}` : undefined,
  output: "static",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
  },
});
