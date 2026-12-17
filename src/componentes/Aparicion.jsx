import { useEffect, useRef, useState } from 'react';

export default function Aparicion({ children, clases = '', retraso = 0 }) {
  const referencia = useRef(null);
  const [elementoVisible, establecerElementoVisible] = useState(false);

  useEffect(() => {
    const elemento = referencia.current;
    if (!elemento) return undefined;
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        establecerElementoVisible(true);
        observador.unobserve(elemento);
      }
    }, { threshold: 0.12 });
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  return <div ref={referencia} className={`reveal ${elementoVisible ? 'is-visible' : ''} ${clases}`} style={{ '--retraso-aparicion': `${retraso}ms`, transitionDelay: `${retraso}ms` }}>{children}</div>;
}



