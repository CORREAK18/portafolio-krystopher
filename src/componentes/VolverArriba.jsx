import { useEffect } from 'react';
import { useLocation } from 'react-router';

export default function VolverArriba() {
  const { pathname: rutaActual } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [rutaActual]);
  return null;
}



