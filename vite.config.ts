import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ["CLIENT_", "SERVER_"]);

  return {
    define: {
      "import.meta.env.SERVER_RAPID_API_KEY": JSON.stringify(
        env.SERVER_RAPID_API_KEY
      ),
      "import.meta.env.SERVER_RAPID_API_HOST": JSON.stringify(
        env.SERVER_RAPID_API_HOST
      ),
    },
    plugins: [react(), tsconfigPaths(), tailwindcss()],
  };
});
