import Icono from './Icono.jsx';

export default function IlustracionProyecto({ proyecto }) {
  return (
    <div className={`project-art detail-art art-${proyecto.tono}`}>
      <span className="art-grid" />
      <span className="art-orbit orbit-one" />
      <span className="art-orbit orbit-two" />
      <div className="art-caption"><span>{proyecto.categoria}</span><span>{proyecto.anio}</span></div>
      <div className="art-icon"><Icono nombre={proyecto.icono} tamano={74} grosor={1.25} /></div>
      <div className="art-code"><span>DETALLE / {proyecto.anio}</span><b>KC</b></div>
      <span className="art-status"><i />{proyecto.estado}</span>
    </div>
  );
}



