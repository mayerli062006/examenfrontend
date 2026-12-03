// Importamos StrictMode para detectar problemas potenciales en desarrollo
import { StrictMode } from 'react';
// Importamos createRoot para montar la aplicación en el DOM
import { createRoot } from 'react-dom/client';
// Importamos BrowserRouter para habilitar el enrutamiento en la app
import { BrowserRouter } from 'react-router-dom';
// Importamos el componente raíz con el mapa de rutas
import App from './App.jsx';
import './index.css';

// Buscamos el elemento #root y renderizamos la aplicación envuelta en el router
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* basename toma '/examenfrontend/' desde vite.config.js en producción */}
    <BrowserRouter basename="/examenfrontend">
      <App />
    </BrowserRouter>
  </StrictMode>
);