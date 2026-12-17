import { useMemo, useState } from 'react';
import TarjetaProyecto from '../componentes/TarjetaProyecto.jsx';
import Aparicion from '../componentes/Aparicion.jsx';
import { proyectos } from '../datos/proyectos.js';

const categorias = ['Todos', 'Inteligencia artificial', 'Aplicaciones web', 'Aplicaciones móviles'];

function obtenerCategoria(proyecto) {
  if (proyecto.categoria.includes('IA')) return 'Inteligencia artificial';
  if (proyecto.categoria.includes('móvil') || proyecto.categoria.includes('Android')) return 'Aplicaciones móviles';
  return 'Aplicaciones web';
}

export default function Proyectos() {
  const [categoriaActiva, establecerCategoriaActiva] = useState('Todos');
  const proyectosVisibles = useMemo(() => {
    if (categoriaActiva === 'Todos') return proyectos;
    return proyectos.filter((proyecto) => obtenerCategoria(proyecto) === categoriaActiva);
  }, [categoriaActiva]);

  return (
    <div className="page-wrap interior-page">
      <section className="page-intro">
        <Aparicion>
          <span className="eyebrow">PROYECTOS</span>
          <h1>Proyectos personales<br />y en equipo<span className="accent-dot">.</span></h1>
          <p>En cada proyecto describo qué hace, qué tecnologías usé y cuál fue mi participación.</p>
        </Aparicion>
        <Aparicion clases="intro-index" retraso={100}>
          <strong>0{proyectos.length}</strong>
          <span>PROYECTOS<br />DOCUMENTADOS</span>
        </Aparicion>
      </section>
      <section className="projects-list-section">
        <div className="filter-row">
          <span>{proyectosVisibles.length} proyectos</span>
          <div className="filter-pills" role="group" aria-label="Filtrar por tipo de proyecto">
            {categorias.map((categoria) => (
              <button
                key={categoria}
                className={categoriaActiva === categoria ? 'filter-pill active' : 'filter-pill'}
                onClick={() => establecerCategoriaActiva(categoria)}
              >
                {categoria}
              </button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {proyectosVisibles.map((proyecto, indice) => (
            <TarjetaProyecto proyecto={proyecto} indice={indice} key={proyecto.identificador} />
          ))}
        </div>
      </section>
    </div>
  );
}



