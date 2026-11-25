import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const appName = process.env.APP;

if (!appName) {
  throw new Error(
    'APP 환경변수가 필요합니다. 예: APP=counter vite (또는 pnpm dev:counter)',
  );
}

const appRoot = resolve(import.meta.dirname, "apps", appName);

export default defineConfig({
  root: appRoot,
  plugins: [react(), tailwindcss()],
  build: {
    outDir: resolve(import.meta.dirname, "dist", appName),
    emptyOutDir: true,
  },
});
