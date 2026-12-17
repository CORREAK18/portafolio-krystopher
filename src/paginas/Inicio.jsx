import { Link } from 'react-router';
import Icono from '../componentes/Icono.jsx';
import TarjetaProyecto from '../componentes/TarjetaProyecto.jsx';
import Aparicion from '../componentes/Aparicion.jsx';
import { proyectos, perfiles } from '../datos/proyectos.js';

const proyectosDestacados = proyectos.filter((proyecto) => proyecto.destacado);

export default function Inicio() {
  return (
    <>
      <section className="hero page-wrap">
        <div className="hero-copy">
          <Aparicion>
            <span className="eyebrow"><span className="eyebrow-line" /> PIURA, PERÚ · INGENIERÍA INFORMÁTICA</span>
          </Aparicion>
          <Aparicion retraso={80}>
            <h1>Hola, soy Krystopher<span className="accent-dot">.</span></h1>
          </Aparicion>
          <Aparicion retraso={140}>
            <p className="hero-description">
              Soy bachiller en Ingeniería Informática por la Universidad Nacional de Piura. Desarrollo aplicaciones y APIs; en mis proyectos recientes he trabajado con backend, React e inteligencia artificial.
            </p>
          </Aparicion>
          <Aparicion retraso={200} clases="hero-actions">
            <Link to="/proyectos" className="button button-primary">Ver proyectos <Icono nombre="flechaDerecha" tamano={17} /></Link>
            <a href="./cv-resumen.pdf" className="button button-secondary" download>Descargar CV <Icono nombre="descargar" tamano={16} /></a>
          </Aparicion>
          <Aparicion retraso={250} clases="hero-social-row">
            <span>GITHUB</span>
            <a href={perfiles.krystopher1808} target="_blank" rel="noreferrer"><Icono nombre="github" tamano={16} /> KRYSTOPHER1808 <Icono nombre="flecha" tamano={13} /></a>
            <a href={perfiles.correak18} target="_blank" rel="noreferrer"><Icono nombre="github" tamano={16} /> CORREAK18 <Icono nombre="flecha" tamano={13} /></a>
          </Aparicion>
        </div>

        <Aparicion clases="hero-visual" retraso={100}>
          <div className="hero-brand-card" aria-label="Identidad visual de Krystopher Correa">
            <div className="brand-card-top"><span>KC / 01</span><span>PIURA · PERÚ</span></div>
            <div className="brand-card-mark" aria-hidden="true">
              <span className="brand-bracket">&lt;</span><span className="brand-initials">KC</span><span className="brand-bracket">/&gt;</span>
              <span className="brand-mark-line" />
            </div>
            <div className="brand-card-name">KRYSTOPHER<br />CORREA JUAREZ</div>
            <div className="brand-card-bottom"><span>SOFTWARE · DATOS · IA</span><Icono nombre="destello" tamano={17} /></div>
          </div>
          <div className="hero-skills-note">
            <span className="eyebrow">ÁREAS DE TRABAJO</span>
            <p>Backend y APIs<br />Aplicaciones web<br />IA aplicada</p>
          </div>
          <span className="hero-orbit orbit-a" aria-hidden="true" />
        </Aparicion>
        <a className="scroll-cue" href="#proyectos-destacados"><span /> PROYECTOS DESTACADOS</a>
      </section>

      <section className="section page-wrap" id="proyectos-destacados">
        <div className="section-heading">
          <Aparicion>
            <div><span className="eyebrow">PROYECTOS</span><h2>En qué he trabajado<span className="accent-dot">.</span></h2></div>
          </Aparicion>
          <Aparicion retraso={80}>
            <p>Hay proyectos personales y colaborativos. En cada ficha indico el contexto, las tecnologías y mi aporte.</p>
          </Aparicion>
        </div>
        <div className="project-grid">
          {proyectosDestacados.map((proyecto, indice) => (
            <TarjetaProyecto proyecto={proyecto} indice={indice} key={proyecto.identificador} />
          ))}
        </div>
        <div className="section-more">
          <span>También puedes revisar el código en GitHub.</span>
          <Link to="/proyectos" className="text-link">Todos los proyectos <Icono nombre="flechaDerecha" tamano={16} /></Link>
        </div>
      </section>

      <section className="about-strip">
        <div className="page-wrap about-strip-inner">
          <Aparicion clases="about-strip-symbol"><span>K<span>.</span></span><small>PIURA<br />PERÚ</small></Aparicion>
          <Aparicion clases="about-strip-copy" retraso={100}>
            <span className="eyebrow">PERFIL</span>
            <h2>Backend, datos<br /><em>y aplicaciones.</em></h2>
            <p>Me interesa entender el problema antes de elegir la herramienta. En mis proyectos he usado Python, FastAPI, React, SQL y modelos de lenguaje.</p>
            <Link to="/sobre-mi" className="button button-light">Ver experiencia y formación <Icono nombre="flechaDerecha" tamano={16} /></Link>
          </Aparicion>
        </div>
      </section>

      <section className="contact-cta page-wrap">
        <Aparicion>
          <span className="eyebrow">CONTACTO</span>
          <h2>¿Quieres conversar<br />sobre un proyecto?</h2>
          <p>Puedes escribirme o revisar mis repositorios en GitHub.</p>
          <a href="mailto:gianpablo1808@gmail.com" className="button button-primary">gianpablo1808@gmail.com <Icono nombre="flecha" tamano={17} /></a>
        </Aparicion>
      </section>
    </>
  );
}



