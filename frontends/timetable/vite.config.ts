import { defineConfig, type ProxyOptions } from 'vite'
import react from '@vitejs/plugin-react'

const api: ProxyOptions = {
  target: process.env.API_URL ?? 'http://localhost:8080',
  configure: (proxy) => proxy.on('proxyReq', (req) => req.removeHeader('origin')),
}

export default defineConfig({
  plugins: [react()],
  server: { port: 5152, proxy: { '/api': api } },
  preview: { port: 5152, proxy: { '/api': api } },
})