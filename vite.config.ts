import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // "@": "/src",
      src: "/src",
      assets: "/src/assets",
      pollManager: "/src/pollManager",
      stepManager: "/src/stepManager",
      ansManager: "/src/ansManager",
      resultManager: "/src/resultManager",
      gui: "/src/gui",
      utils: "/src/utils",
    }
  }
})
