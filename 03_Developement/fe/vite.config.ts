import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: "/KTPM_FE",
  cacheDir: "/tmp/vite-cache",
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    disabled: true,
  },
  server: {
    fs: {
      // Cho phép đọc file từ OneDrive (network drive)
      strict: false,
    },
  },
})
