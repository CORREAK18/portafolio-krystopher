import { Link, useParams } from 'react-router';
import Icono from '../componentes/Icono.jsx';
import IlustracionProyecto from '../componentes/IlustracionProyecto.jsx';
import Aparicion from '../componentes/Aparicion.jsx';
import { proyectos } from '../datos/proyectos.js';

export default function DetalleProyecto() {
  const { identificador } = useParams();
  const proyecto = proyectos.find((elemento) => elemento.identificador === identificador);

  if (!proyecto) {
    return (
      <div className="page-wrap not-found">
        <span className="eyebrow">PROYECTO NO ENCONTRADO</span>
        <h1>Ese proyecto<br />no está en la lista.</h1>
        <Link to="/proyectos" className="button button-primary">Ver proyectos <Icono nombre="flechaDerecha" /></Link>
      </div>
    );
  }

  const proyectosRelacionados = proyectos.filter((elemento) => elemento.identificador !== proyecto.identificador).slice(0, 2);

  return (
    <div className="page-wrap interior-page detail-page">
      <Link to="/proyectos" className="back-link"><Icono nombre="flechaDerecha" tamano={16} clase="back-arrow" /> Todos los proyectos</Link>
      <section className="detail-hero">
        <Aparicion clases="detail-title-block">
          <span className="eyebrow">{proyecto.tipo} · {proyecto.anio}</span>
          <h1>{proyecto.nombre}<span className="accent-dot">.</span></h1>
          <p>{proyecto.resumen}</p>
          <div className="detail-actions">
            <a href={proyecto.repositorio} target="_blank" rel="noreferrer" className="button button-primary">Ver código en GitHub <Icono nombre="flecha" tamano={16} /></a>
            {proyecto.demostracion && <a href={proyecto.demostracion} target="_blank" rel="noreferrer" className="button button-secondary">{proyecto.nombreDemo} <Icono nombre="flecha" tamano={16} /></a>}
          </div>
        </Aparicion>
        <Aparicion retraso={100}><IlustracionProyecto proyecto={proyecto} /></Aparicion>
      </section>

      <section className="detail-content-grid">
        <Aparicion clases="detail-main">
          <span className="eyebrow">MI PARTICIPACIÓN</span>
          <h2>Qué hice<span className="accent-dot">.</span></h2>
          <p className="detail-lead">{proyecto.aporte}</p>
          <h3>Funciones principales</h3>
          <ul className="detail-list">
            {proyecto.detalles.map((detalle) => <li key={detalle}><Icono nombre="correcto" tamano={17} /> <span>{detalle}</span></li>)}
          </ul>
          <h3>Tecnologías</h3>
          <div className="tag-list detail-tags">
            {proyecto.tecnologias.map((tecnologia) => <span key={tecnologia} className="tag">{tecnologia}</span>)}
          </div>
        </Aparicion>
        <Aparicion clases="detail-aside" retraso={100}>
          <div className="detail-facts">
            <span className="eyebrow">DATOS DEL PROYECTO</span>
            <dl>
              <div><dt>Participación</dt><dd>{proyecto.tipo}</dd></div>
              <div><dt>Área</dt><dd>{proyecto.categoria}</dd></div>
              <div><dt>Año</dt><dd>{proyecto.anio}</dd></div>
              <div><dt>Cuenta</dt><dd>{proyecto.cuenta}</dd></div>
              <div><dt>Estado</dt><dd><span className="status-dot" /> {proyecto.estado}</dd></div>
            </dl>
          </div>
          {proyecto.contribuciones && (
            <a href={proyecto.contribuciones} target="_blank" rel="noreferrer" className="aside-link">
              Ver mis cambios en GitHub <Icono nombre="flecha" tamano={15} />
            </a>
          )}
        </Aparicion>
      </section>

      <section className="related-section">
        <div className="section-heading"><div><span className="eyebrow">MÁS PROYECTOS</span><h2>También puedes ver<span className="accent-dot">.</span></h2></div></div>
        <div className="project-grid">
          {proyectosRelacionados.map((elemento) => <ProyectoRelacionado key={elemento.identificador} proyecto={elemento} />)}
        </div>
      </section>
    </div>
  );
}

function ProyectoRelacionado({ proyecto }) {
  return (
    <Link to={`/proyectos/${proyecto.identificador}`} className={`related-card related-${proyecto.tono}`}>
      <span className="eyebrow">{proyecto.categoria}</span>
      <h3>{proyecto.nombre}</h3>
      <span className="text-link">Ver proyecto <Icono nombre="flechaDerecha" tamano={16} /></span>
    </Link>
  );
}



