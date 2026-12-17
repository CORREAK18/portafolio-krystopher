import { Link } from 'react-router';
import Icono from './Icono.jsx';

export default function TarjetaProyecto({ proyecto, indice = 0 }) {
  return (
    <article className={`project-card project-card-${proyecto.tono}`} style={{ '--retraso-tarjeta': `${indice * 70}ms` }}>
      <div className={`project-art art-${proyecto.tono}`}>
        <span className="art-grid" />
        <span className="art-orbit orbit-one" />
        <span className="art-orbit orbit-two" />
        <div className="art-caption"><span>{proyecto.categoria}</span><span>{proyecto.anio}</span></div>
        <div className="art-icon"><Icono nombre={proyecto.icono} tamano={40} grosor={1.45} /></div>
        <div className="art-code"><span>PROYECTO / {proyecto.anio}</span><b>{String(indice + 1).padStart(2, '0')}</b></div>
        <span className="art-status"><i />{proyecto.estado}</span>
      </div>
      <div className="project-card-content">
        <div className="project-card-topline"><span className="project-type">{proyecto.tipo}</span><span className="project-index">0{indice + 1}</span></div>
        <h3>{proyecto.nombre}</h3>
        <p>{proyecto.resumen}</p>
        <div className="tag-list">{proyecto.tecnologias.slice(0, 4).map(tecnologia => <span className="tag" key={tecnologia}>{tecnologia}</span>)}</div>
        <div className="project-card-footer">
          <Link to={`/proyectos/${proyecto.identificador}`} className="text-link">Ver proyecto <Icono nombre="flechaDerecha" tamano={16} /></Link>
          <a href={proyecto.repositorio} target="_blank" rel="noreferrer" className="icon-link" aria-label={`Abrir repositorio de ${proyecto.nombre}`}><Icono nombre="github" tamano={17} /></a>
        </div>
      </div>
    </article>
  );
}



