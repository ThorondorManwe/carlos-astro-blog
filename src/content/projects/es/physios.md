---
layout: ../../../layouts/BlogLayout.astro
title: 'Revista Physios'
pubDate: 2026-01-15
description: 'Migración CMS de Webflow a WordPress para una revista digital científica y académica mexicana, conservando artículos, múltiples autores, categorías, imágenes y URLs heredadas.'
author: 'Carlos Rangel'
jobplace: 'Revista Physios (Freelance)'
image:
    url: '/images/physios_portada.png'
    alt: 'Portada de la revista digital Revista Physios en WordPress.'
---
[Revista Physios](https://physios.mx/) es una revista digital científica y académica mexicana. El proyecto de migración se enfocó en trasladar su plataforma editorial existente de Webflow a WordPress conservando el contenido de los artículos, las relaciones con múltiples autores, las categorías, los metadatos editoriales personalizados, las imágenes y los enlaces heredados.

En lugar de recrear páginas estáticas únicamente a nivel visual, el trabajo se centró en el modelado estructurado del CMS y la integridad de los datos para ofrecer al equipo editorial una plataforma WordPress mantenible y lista para evolucionar.

Decisiones técnicas y trabajo principal:

- **Entradas nativas de WordPress + ACF**: Uso de entradas nativas de WordPress extendidas con Advanced Custom Fields (ACF) en lugar de separar innecesariamente el contenido editorial en múltiples custom post types.
- **Soporte para múltiples autores**: Modelado de artículos con más de un autor junto con categorías, minutos de lectura, banderas editoriales, sumarios y referencias académicas.
- **Mapeo estructurado de CSV y contenido enriquecido**: Mapeo de columnas exportadas desde Webflow (`Titulo`, `Slug`, `Autor`, `Autores`, `Categoría`, `Minutos de lectura`, `Cuerpo`, `Sumario`, `Imagen principal`, `Imagen miniatura`, `Referencias` y campos editoriales relacionados), cuidando el renderizado correcto del HTML enriquecido y las imágenes.
- **SEO técnico y transición a producción**: Mapeo de URLs heredadas de artículos para redirecciones y planeación de cambios de DNS durante la transición a producción.

¿Planeas una transición similar? Conoce mi servicio de [Migración de Webflow a WordPress](/es/services/webflow-to-wordpress-migration/).
