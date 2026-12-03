// Layout.jsx  ESTRUCTURA GENERAL
// Header, Navbar y Footer son ESTÁTICOS
// <Outlet/> es el "hueco" donde React Router pinta la ruta hija
// activa (Inicio, SectionPokedex o SectionEquipo).
import { Outlet } from 'react-router-dom';

import Header from '../components/Header.jsx';


function Layout() {
  return (
    <div className="app">
      <Header />
      
      <main className="contenido">
        <Outlet />
      </main>
    
    </div>
  );
}

export default Layout;
