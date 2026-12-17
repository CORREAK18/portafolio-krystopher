import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import Icono from './Icono.jsx';

const enlacesNavegacion = [
  { ruta: '/', texto: 'Inicio', exacta: true },
  { ruta: '/proyectos', texto: 'Proyectos' },
  { ruta: '/sobre-mi', texto: 'Sobre mí' },
];

export default function BarraNavegacion() {
  const [menuAbierto, establecerMenuAbierto] = useState(false);
  const cerrarMenu = () => establecerMenuAbierto(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" onClick={cerrarMenu} aria-label="Inicio: Krystopher Correa">
          <span className="brand-mark">K<span>.</span></span>
          <span className="brand-name">KRYSTOPHER<br /><small>DESARROLLO DE SOFTWARE</small></span>
        </Link>
        <button className="menu-toggle" onClick={() => establecerMenuAbierto(!menuAbierto)} aria-expanded={menuAbierto} aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}>
          <Icono nombre={menuAbierto ? 'cerrar' : 'menu'} tamano={21} />
        </button>
        <nav className={`main-nav ${menuAbierto ? 'is-open' : ''}`} aria-label="Navegación principal">
          {enlacesNavegacion.map((enlace) => <NavLink key={enlace.ruta} to={enlace.ruta} end={enlace.exacta} onClick={cerrarMenu} className={({ isActive: estaActiva }) => `nav-link ${estaActiva ? 'active' : ''}`}>{enlace.texto}</NavLink>)}
          <a className="nav-contact" href="mailto:gianpablo1808@gmail.com" onClick={cerrarMenu}>Contacto <Icono nombre="flecha" tamano={15} /></a>
        </nav>
      </div>
    </header>
  );
}



