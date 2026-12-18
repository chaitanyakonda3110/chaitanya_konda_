import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' emits relative asset URLs, so the same build works on
// username.github.io/<any-repo>/ and on a custom domain without edits.
// Routing is hash-based (#/project/<slug>), so refreshes never hit a 404.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 700,
  },
})
