import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // To'g'ri import shu
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(), 
    tailwindcss(),
  ],
})