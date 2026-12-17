import { Link } from 'react-router';
import Icono from '../componentes/Icono.jsx';
import Aparicion from '../componentes/Aparicion.jsx';
import { certificados, experienciaLaboral, perfiles } from '../datos/proyectos.js';

const gruposHabilidades = [
  { titulo: 'Backend y APIs', tecnologias: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'Node.js', 'REST', 'OpenAPI'] },
  { titulo: 'Inteligencia artificial', tecnologias: ['RAG', 'LangChain', 'LangGraph', 'Agentes de IA', 'FAISS'] },
  { titulo: 'Bases de datos', tecnologias: ['PostgreSQL', 'MySQL', 'SQL Server', 'MongoDB', 'Pydantic'] },
  { titulo: 'Frontend y herramientas', tecnologias: ['React', 'JavaScript', 'TypeScript', 'Git y GitHub', 'Docker', 'Scrum'] },
];

export default function AcercaDe() {
  return (
    <div className="page-wrap interior-page about-page">
      <section className="page-intro about-intro">
        <Aparicion>
          <span className="eyebrow">PERFIL PROFESIONAL</span>
          <h1>Krystopher Correa<span className="accent-dot">.</span></h1>
          <p>Soy bachiller en Ingeniería Informática por la Universidad Nacional de Piura. He participado en proyectos de desarrollo de software y en servicios de soporte informático.</p>
          <p>En mis proyectos recientes trabajé con APIs, aplicaciones web y móviles, bases de datos y recuperación de información con RAG.</p>
          <div className="profile-links">
            <a href={perfiles.krystopher1808} target="_blank" rel="noreferrer"><Icono nombre="github" /> KRYSTOPHER1808 <Icono nombre="flecha" tamano={13} /></a>
            <a href={perfiles.correak18} target="_blank" rel="noreferrer"><Icono nombre="github" /> CORREAK18 <Icono nombre="flecha" tamano={13} /></a>
          </div>
        </Aparicion>
      </section>

      <section className="content-section cv-downloads-section">
        <div className="section-heading">
          <div><span className="eyebrow">DOCUMENTOS</span><h2>Descarga mi CV<span className="accent-dot">.</span></h2></div>
        </div>
        <div className="cv-downloads">
          <Aparicion clases="cv-download-card">
            <div><h3>CV resumido</h3><p>Versión de una página con mi perfil, formación y experiencia principal.</p></div>
            <a className="text-link" href="./cv-resumen.pdf" download>Descargar <Icono nombre="descargar" tamano={16} /></a>
          </Aparicion>
          <Aparicion clases="cv-download-card" retraso={70}>
            <div><h3>CV documentado</h3><p>Versión completa con constancias y documentos que respaldan mi formación y experiencia.</p></div>
            <a className="text-link" href="./cv-documentado.pdf" download>Descargar <Icono nombre="descargar" tamano={16} /></a>
          </Aparicion>
        </div>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <div><span className="eyebrow">EXPERIENCIA</span><h2>Mi trayectoria<span className="accent-dot">.</span></h2></div>
        </div>
        <div className="timeline">
          {experienciaLaboral.map((experiencia, indice) => (
            <Aparicion clases="timeline-item" key={experiencia.cargo + experiencia.entidad} retraso={indice * 60}>
              <span className="timeline-date">{experiencia.periodo}</span>
              <span className="timeline-marker"><i /></span>
              <div className="timeline-copy">
                <h3>{experiencia.cargo}</h3>
                <span>{experiencia.entidad}</span>
                <p>{experiencia.descripcion}</p>
              </div>
            </Aparicion>
          ))}
        </div>
      </section>

      <section className="content-section skills-section">
        <div className="section-heading">
          <div><span className="eyebrow">TECNOLOGÍAS</span><h2>Herramientas que he usado<span className="accent-dot">.</span></h2></div>
          <p>En proyectos personales, académicos y colaborativos.</p>
        </div>
        <div className="skills-grid">
          {gruposHabilidades.map((grupo, indice) => (
            <Aparicion clases="skill-group" key={grupo.titulo} retraso={indice * 55}>
              <span className="skill-index">0{indice + 1}</span>
              <h3>{grupo.titulo}</h3>
              <div className="tag-list">{grupo.tecnologias.map((tecnologia) => <span key={tecnologia} className="tag">{tecnologia}</span>)}</div>
            </Aparicion>
          ))}
        </div>
      </section>

      <section className="content-section certificate-section">
        <div className="section-heading">
          <div><span className="eyebrow">CURSOS Y RECONOCIMIENTOS</span><h2>Formación complementaria<span className="accent-dot">.</span></h2></div>
        </div>
        <div className="certificate-list">
          {certificados.map((certificado, indice) => (
            <Aparicion clases="certificate-row" key={certificado.nombre} retraso={indice * 50}>
              <span className="certificate-number">0{indice + 1}</span>
              <div><h3>{certificado.nombre}</h3><p>{certificado.entidad}</p></div>
              <span className="certificate-hours">{certificado.horas}</span>
              <span className="certificate-year">{certificado.anio}</span>
            </Aparicion>
          ))}
        </div>
      </section>

      <section className="about-bottom-cta">
        <div><span className="eyebrow">PROYECTOS</span><h2>Revisa el código y los detalles.</h2></div>
        <Link to="/proyectos" className="button button-primary">Ver proyectos <Icono nombre="flechaDerecha" /></Link>
      </section>
    </div>
  );
}



