import { Link } from 'react-router';
import Icono from '../componentes/Icono.jsx';

export default function NoEncontrado() {
  return <section className="page-wrap not-found"><span className="eyebrow">404 / PÁGINA NO ENCONTRADA</span><h1>Esta página<br />no está disponible.</h1><Link to="/" className="button button-primary">Volver al inicio <Icono nombre="flechaDerecha" /></Link></section>;
}



