import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// `base: './'` makes the build work from any path, so it deploys to
// https://<user>.github.io/<repo>/ or a custom domain without changes.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
  },
})
