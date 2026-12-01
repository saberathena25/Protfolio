import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  // GitHub Pages serves project sites from /<repo>/, so the deploy workflow
  // passes VITE_BASE. Local dev and the Cloudflare build stay at the root.
  const env = loadEnv(mode, '.', '')

  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), tailwindcss(), cloudflare()],
    server: { port: 5173, strictPort: false },
  }
})
