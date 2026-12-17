# Portafolio de Krystopher Correa

Portafolio web construido con React, Vite y React Router. Incluye páginas de inicio, proyectos, fichas de proyecto y perfil profesional. Usa rutas hash para que los enlaces internos funcionen al publicarlo en GitHub Pages.

## Requisitos

- Node.js 22.12 o superior
- pnpm

## Ejecutar localmente

```bash
pnpm install
pnpm dev
```

Vite mostrará la dirección local para abrir en el navegador.

## Crear la versión de publicación

```bash
pnpm build
```

Los archivos listos para publicar quedarán en `dist/`.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo, por ejemplo `portafolio-krystopher`, y sube el contenido de esta carpeta a la rama `main`.
2. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente de publicación.
3. El flujo de `.github/workflows/publicar.yml` compila y publica el sitio al hacer push a `main`.
4. La dirección será `https://<tu-usuario>.github.io/<nombre-del-repositorio>/`.

## Contenido

- El CV resumido está en `public/cv-resumen.pdf`.
- El CV documentado completo está en `public/cv-documentado.pdf`.
- La foto del perfil está en `public/recursos/foto-krystopher.png`.
- Las páginas están en `src/paginas/`, los componentes en `src/componentes/` y los datos en `src/datos/proyectos.js`.
- La configuración obligatoria de Vite está en `vite.config.js`; el despliegue de GitHub Pages, en `.github/workflows/publicar.yml`.

Los proyectos, la experiencia y los certificados se pueden editar en `src/datos/proyectos.js`. MediFlow aparece como trabajo colaborativo y enlaza a los cambios realizados en el repositorio del equipo.
