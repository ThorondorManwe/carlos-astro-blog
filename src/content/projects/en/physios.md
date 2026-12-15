---
layout: ../../../layouts/BlogLayout.astro
title: 'Revista Physios'
pubDate: 2026-01-15
description: 'Webflow to WordPress CMS migration for a Mexican scientific and academic digital magazine, preserving articles, multiple authors, categories, images, and legacy URLs.'
author: 'Carlos Rangel'
jobplace: 'Revista Physios (Freelance)'
image:
    url: '/images/physios_portada.png'
    alt: 'Revista Physios digital magazine homepage on WordPress.'
---
[Revista Physios](https://physios.mx/) is a Mexican scientific and academic digital magazine. The migration project focused on moving its existing Webflow publishing platform to WordPress while preserving article content, multiple-author relationships, categories, custom editorial metadata, images, and legacy article links.

Rather than recreating static pages visually, the project centered on structured CMS modeling and database integrity so the editorial team could continue publishing and expanding the magazine in WordPress.

Key technical decisions and work included:

- **Native WordPress Posts + ACF**: Extending native WordPress posts with Advanced Custom Fields (ACF) rather than splitting editorial content unnecessarily into isolated custom post types.
- **Multiple-Author Editorial Support**: Modeling support for articles authored by more than one contributor alongside categories, reading time, editorial flags, summaries, and academic references.
- **Structured CSV Field Mapping & Rich Content**: Mapping exported Webflow CSV fields (`Titulo`, `Slug`, `Autor`, `Autores`, `Categoría`, `Minutos de lectura`, `Cuerpo`, `Sumario`, `Imagen principal`, `Imagen miniatura`, `Referencias`, and related editorial flags) while ensuring rich article HTML and images rendered properly.
- **Technical SEO & Production Transition**: Mapping legacy article URLs for redirects and planning DNS transition steps for production cutover.

Looking to plan a similar transition? Explore my [Webflow to WordPress Migration service](/services/webflow-to-wordpress-migration/).
