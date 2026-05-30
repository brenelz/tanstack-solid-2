import { tanstackStart } from "@tanstack/solid-start/plugin/vite";
import { defineConfig } from "vite";
import solidPlugin from "vite-plugin-solid";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [tanstackStart(), solidPlugin({ ssr: true })],
  server: {
    host: "0.0.0.0",
  },
});
