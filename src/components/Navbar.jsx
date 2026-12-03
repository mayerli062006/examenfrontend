// Navbar.jsx — BARRA DE NAVEGACIÓN 
// 4 botones que cambian de ruta con useNavigate 
// useLocation indica la URL actual para marcar el botón activo
import { useNavigate, useLocation } from 'react-router-dom';

// exacta: true  -> activo solo si la URL es exactamente esa ruta
// exacta: false -> activo también en sus sub-rutas (/pokedex/axios)
const BOTONES = [
    { texto: 'Inicio', ruta: '/', exacta: true },
    { texto: 'Vitrina', ruta: '/catalogo', exacta: false },
    { texto: 'Mi canasta ', ruta: '/compras', exacta: true },
    { texto: 'Mi pedido', ruta: '/compras/resumen', exacta: true },
];

function Navbar() {
    //cada boton cambia de pagina con useNavigate
    const navigate = useNavigate();
    //el boton de la ruta actual se resalta con un estilo distinto con useLocation
    const { pathname } = useLocation();

    const estaActivo = (boton) =>
        boton.exacta ? pathname === boton.ruta : pathname.startsWith(boton.ruta);

    return (
        <nav className="navbar" aria-label="Navegación principal">
            {BOTONES.map((boton) => (
                <button
                    key={boton.ruta}
                    type="button"
                    className={`navbar__btn ${estaActivo(boton) ? 'navbar__btn--activo' : ''}`}
                    onClick={() => navigate(boton.ruta)}
                >
                    {boton.texto}
                </button>
            ))}
        </nav>
    );
}

export default Navbar;
