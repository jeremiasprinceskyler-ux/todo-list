import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base:"/todo-list/",
  server: {
    port: 5173, // you can change the dev server port if needed
  },
  build: {
    outDir: 'dist', // default build folder
  },
})
