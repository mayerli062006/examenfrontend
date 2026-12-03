// Configuración de Vite para el proyecto Frutivalle
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Repositorio: https://github.com/mayerli062006/examenfrontend
export default defineConfig({
  plugins: [react()],
  // Ruta base entre barras para el despliegue
  base: '/frutivalle/',
})