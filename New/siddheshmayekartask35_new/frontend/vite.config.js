import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const proxy = {
    "/api": {
      target: env.WORKOUT_API_TARGET || "http://localhost:4000",
      changeOrigin: true,
      secure: true,
    },
  };

  return {
    esbuild: { jsx: "automatic" },
    server: { proxy },
    preview: { proxy },
  };
});