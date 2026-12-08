import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const projectRoot = process.cwd()

/**
 * Copy the PHP backend into dist/ on build so a production build served by
 * XAMPP is self-contained (site at /, API at /backend/api).
 */
function copyBackendPlugin() {
  return {
    name: 'copy-php-backend',
    apply: 'build',
    closeBundle() {
      const source = path.join(projectRoot, 'backend')
      const target = path.join(projectRoot, 'dist', 'backend')
      if (!fs.existsSync(source)) return

      fs.rmSync(target, { recursive: true, force: true })
      fs.cpSync(source, target, {
        recursive: true,
        filter: (file) => !file.endsWith('config.local.php'),
      })
    },
  }
}

// Vite configuration for the CAR CONCEPT project.
export default defineConfig({
  plugins: [react(), copyBackendPlugin()],
  server: {
    proxy: {
      // Dev: run `php -S 127.0.0.1:8000 -t backend` and the React app talks to it
      // through these proxies, so there are no CORS or cookie issues.
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
  preview: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
})
