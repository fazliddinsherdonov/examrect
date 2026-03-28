import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import React from 'react-router-dom'

export default defineConfig({
  plugins: [
    tailwindcss(),
    React()
  ],
})