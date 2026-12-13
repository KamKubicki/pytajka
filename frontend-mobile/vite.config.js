import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Production is served by the backend under the /m path prefix (single-container
  // deployment behind a reverse proxy); the dev server still serves from the root.
  base: process.env.NODE_ENV === 'production' ? '/m/' : '/',
  plugins: [react()],
  server: {
    port: 3002,
    host: '0.0.0.0',
    historyApiFallback: true
  }
})