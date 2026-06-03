import devServer from "@hono/vite-dev-server"
import path from "path"
const __dirname = import.meta.dirname
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// kimi-plugin-inspect-react 为可选开发插件，未安装时自动跳过
let inspectPlugin: any
try {
  const mod = await import('kimi-plugin-inspect-react')
  inspectPlugin = mod.inspectAttr()
} catch {
  console.warn('kimi-plugin-inspect-react not found, skipping.')
}

const plugins: any[] = [
  devServer({ entry: "api/boot.ts", exclude: [/^\/(?!api\/).*$/] }),
  react(),
]
if (inspectPlugin) {
  plugins.unshift(inspectPlugin)
}

// https://vite.dev/config/
export default defineConfig({
  plugins,
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@contracts": path.resolve(__dirname, "./contracts"),
      "@db": path.resolve(__dirname, "./db"),
      "db": path.resolve(__dirname, "./db"),
    },
  },
  envDir: path.resolve(__dirname),
  build: {
    outDir: path.resolve(__dirname, "dist/public"),
    emptyOutDir: true,
  },
});
