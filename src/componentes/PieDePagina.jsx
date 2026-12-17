import Icono from './Icono.jsx';

export default function PieDePagina() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <span className="eyebrow">Contacto</span>
          <h2>¿Hablamos?</h2>
        </div>
        <a className="footer-email" href="mailto:gianpablo1808@gmail.com">gianpablo1808@gmail.com <Icono nombre="flecha" tamano={18} /></a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Krystopher Gianpablo Correa Juarez</span>
        <div className="footer-socials">
          <a href="https://github.com/KRYSTOPHER1808" target="_blank" rel="noreferrer" aria-label="Perfil de GitHub KRYSTOPHER1808"><Icono nombre="github" /></a>
          <a href="https://github.com/CORREAK18" target="_blank" rel="noreferrer" aria-label="Perfil de GitHub CORREAK18"><Icono nombre="github" /></a>
          <a href="https://linkedin.com/in/krystopher-gianpablo-correa-juarez-08b423406" target="_blank" rel="noreferrer" aria-label="Perfil de LinkedIn"><Icono nombre="linkedin" /></a>
        </div>
        <span>Hecho en Piura, Perú <span className="footer-dot">●</span></span>
      </div>
    </footer>
  );
}



