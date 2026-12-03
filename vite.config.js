// Configuración de Vite para el proyecto Frutivalle en GitHub Pages
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Repositorio: https://github.com/mayerli062006/examenfrontend
export default defineConfig({
  plugins: [react()],
  // Debe coincidir con el nombre del repositorio en GitHub Pages
  base: '/examenfrontend/',
})