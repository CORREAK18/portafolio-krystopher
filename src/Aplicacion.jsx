import { Route, Routes } from 'react-router';
import BarraNavegacion from './componentes/BarraNavegacion.jsx';
import PieDePagina from './componentes/PieDePagina.jsx';
import VolverArriba from './componentes/VolverArriba.jsx';
import Inicio from './paginas/Inicio.jsx';
import Proyectos from './paginas/Proyectos.jsx';
import DetalleProyecto from './paginas/DetalleProyecto.jsx';
import AcercaDe from './paginas/AcercaDe.jsx';
import NoEncontrado from './paginas/NoEncontrado.jsx';

export default function Aplicacion() {
  return (
    <>
      <VolverArriba />
      <BarraNavegacion />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/proyectos/:identificador" element={<DetalleProyecto />} />
          <Route path="/sobre-mi" element={<AcercaDe />} />
          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </main>
      <PieDePagina />
    </>
  );
}



