---
layout: ../../../layouts/BlogLayout.astro
title: 'GitHub Finder'
pubDate: 2024-09-01
description: 'Una aplicación en React para buscar usuarios de GitHub y explorar perfiles, construida a través del curso React Front to Back de Brad Traversy.'
author: 'Carlos Rangel'
jobplace: 'Proyecto personal de aprendizaje'
image:
    url: 'https://micaminodev.com/wp-content/uploads/GitHub_Finder.webp'
    alt: 'Interfaz de búsqueda de usuarios de GitHub Finder.'
---
Construí GitHub Finder como parte del curso [React Front to Back](https://www.traversymedia.com/Modern-React-Front-To-Back-Course) de Brad Traversy. Después de aprender React mediante la documentación y ejercicios más pequeños, quería practicar construyendo una aplicación que consumiera datos y compartiera estado entre componentes.

Creé los componentes de navegación, pie de página, búsqueda y perfil con React, les di estilo con Tailwind CSS y DaisyUI, y utilicé React Router para navegar entre vistas.

Conecté la aplicación a la API de GitHub para obtener usuarios y detalles de sus perfiles. La interfaz muestra los resultados de búsqueda, abre perfiles individuales y permite a los usuarios limpiar sus resultados antes de iniciar otra búsqueda.

<img src="https://micaminodev.com/wp-content/uploads/GitHub_Finder-detalle-cuenta.webp" class="project-image">

Este proyecto me dio práctica directa con `useReducer`, peticiones a APIs y la organización de componentes de React alrededor de un flujo completo de búsqueda.

[Explora la aplicación en Vercel](https://github-finder-sand-five.vercel.app/).
