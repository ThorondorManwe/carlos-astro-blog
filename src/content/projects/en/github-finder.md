---
layout: ../../../layouts/BlogLayout.astro
title: 'GitHub Finder'
pubDate: 2024-09-01
description: 'A React app for searching GitHub users and exploring profiles, built through Brad Traversy’s React Front to Back course.'
author: 'Carlos Rangel'
jobplace: 'Personal learning project'
image:
    url: 'https://micaminodev.com/wp-content/uploads/GitHub_Finder.webp'
    alt: 'GitHub Finder user search interface.'
---
I built GitHub Finder as part of Brad Traversy's [React Front to Back course](https://www.traversymedia.com/Modern-React-Front-To-Back-Course). After learning React through documentation and smaller exercises, I wanted practice building an application that fetches data and shares state across components.
I created the navigation, footer, search, and profile components with React, styled them with Tailwind CSS and DaisyUI, and used React Router for navigation between views.

I connected the application to the GitHub API to fetch users and profile details. The interface displays search results, opens individual profiles, and lets users clear their results before starting another search.

<img src="https://micaminodev.com/wp-content/uploads/GitHub_Finder-detalle-cuenta.webp" class="project-image">

This project gave me hands-on practice with useReducer, API requests, and organizing React components around a complete search workflow.

[Explore the application on Vercel](https://github-finder-sand-five.vercel.app/).
