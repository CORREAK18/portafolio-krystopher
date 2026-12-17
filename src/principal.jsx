import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import Aplicacion from './Aplicacion.jsx';
import './estilos.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <Aplicacion />
    </HashRouter>
  </React.StrictMode>,
);



