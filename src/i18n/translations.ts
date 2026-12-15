import type { Locale } from "./utils";
import type { NavItem, ProjectItem } from "../data/site";

export interface ValueItem {
  symbol: string;
  name: string;
  copy: string;
}

export interface ExperienceItem {
  start: string;
  end: string;
  company: string;
  role: string;
  description: string;
}

export interface ContactFormLabels {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  feedbackSent: string;
}

export interface PortfolioGalleryLabels {
  categoriesAriaLabel: string;
  categoryLabels: Record<string, string>;
  projectPrefix: string;
  viewProjectPrefix: string;
  previewAltSuffix: string;
  enlargedPreviewAltSuffix: string;
  details: string;
  liveDemo: string;
  dialogFallbackLabel: string;
  projectSuffix: string;
  closeProjectAriaLabel: string;
  readCaseStudy: string;
  openLiveSite: string;
  projectsBasePath: string;
}

export interface FeaturedServiceLink {
  label: string;
  href: string;
}

export interface ServiceListItem {
  name: string;
  description?: string;
  href?: string;
  ctaLabel?: string;
}

export interface LocalizedSiteData {
  navLinks: (NavItem & { key: string })[];
  meta: {
    defaultDescription: string;
    skipToContent: string;
    logoAriaLabel: string;
    menuToggleAriaLabel: string;
    primaryNavAriaLabel: string;
    footerNavAriaLabel: string;
    languageSwitcherAriaLabel: string;
    switchToEnLabel: string;
    switchToEsLabel: string;
    bannerPrimaryAlt: string;
    bannerSecondaryAlt: string;
  };
  identity: {
    firstName: string;
    fullName: string;
    location: string;
    country: string;
    occupation: string;
    hobbies: string[];
    skills: string[];
    learning: string[];
    happy: boolean;
  };
  heroRoles: string[];
  intro: string;
  pageIntro: string;
  experienceHeadline: string;
  aboutLorem: string;
  bodyCopy: string;
  serviceCopy: string;
  portfolioCategories: string[];
  portfolioProjects: ProjectItem[];
  servicesList: (string | ServiceListItem)[];
  homeFeaturedServices: FeaturedServiceLink[];
  experienceList: ExperienceItem[];
  driveValues: ValueItem[];
  resumeSkills: ValueItem[];
  tagLabels: Record<string, string>;
  contactForm: ContactFormLabels;
  portfolioGallery: PortfolioGalleryLabels;
  pages: {
    home: {
      pageTitle: string;
      heroEyebrow: string;
      exploreAboutAria: string;
      aboutHeading: string;
      aboutHeadingText: string;
      aboutCopyHeadline: string;
      aboutCopyBody: string;
      readMore: string;
      downloadCv: string;
      portfolioHeading: string;
      allProjects: string;
      blogHeading: string;
      blogHeadingText: string;
      byAuthorPrefix: string;
      allPosts: string;
      servicesHeading: string;
      allServices: string;
      contactHeading: string;
    };
    about: {
      pageTitle: string;
      description: string;
      codeTitle: string;
      doodleAriaLabel: string;
      factsHeading: string;
      factsHeadingText: string;
      identityTitle: string;
      quickFactsLabel: string;
      factNamePrefix: string;
      factLocationPrefix: string;
      factLocationMiddle: string;
      factLocationSuffix: string;
      factHobbiesPrefix: string;
      factHobbiesSuffix: string;
      factEducation: string;
      happyNote: string;
      skillsTitle: string;
      stackLabel: string;
      learningTitle: string;
      exploringLabel: string;
      driveHeading: string;
    };
    portfolio: {
      pageTitle: string;
      description: string;
      codeTitle: string;
    };
    blog: {
      pageTitle: string;
      description: string;
      codeTitle: string;
      intro: string;
      browseTags: string;
      rssFeed: string;
      byAuthorPrefix: string;
      readPost: string;
    };
    tags: {
      pageTitle: string;
      description: string;
      codeTitle: string;
      intro: string;
      allPosts: string;
      allTags: string;
      tagDescription: (tagLabel: string) => string;
      showingPosts: (count: number, tagLabel: string) => string;
    };
    services: {
      pageTitle: string;
      description: string;
      codeTitle: string;
      featuredEyebrow: string;
      featuredTitle: string;
      featuredDescription: string;
      featuredMeta: string;
      featuredCta: string;
    };
    resume: {
      pageTitle: string;
      description: string;
      codeTitle: string;
      introSuffix: string;
      downloadCv: string;
      experienceHeading: string;
      skillsHeading: string;
      skillsIntro: string;
    };
    contact: {
      pageTitle: string;
      description: string;
      codeTitle: string;
      phoneLabel: string;
      phoneValue: string;
      emailLabel: string;
      addressLabel: string;
    };
    postLayout: {
      backToBlog: string;
      publishedLabel: string;
      authorLabel: string;
    };
    projectLayout: {
      backToPortfolio: string;
      workingAtLabel: string;
      liveDemo: string;
    };
    notFound: {
      pageTitle: string;
      message: string;
      returnHome: string;
    };
    rss: {
      title: string;
      description: string;
      language: string;
    };
  };
}

const commonSkills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "ColdFusion",
  "SQL Server",
  "jQuery",
  "WordPress",
];

const commonLearning = ["TypeScript", "Laravel", "PostgreSQL", "Docker"];

export const translations: Record<Locale, LocalizedSiteData> = {
  en: {
    navLinks: [
      { key: "home", name: "home", href: "/" },
      { key: "about", name: "about", href: "/about/" },
      { key: "portfolio", name: "portfolio", href: "/portfolio/" },
      { key: "blog", name: "blog", href: "/blog/" },
      { key: "tags", name: "tags", href: "/tags/" },
      { key: "services", name: "services", href: "/services/" },
      { key: "resume", name: "resume", href: "/resume/" },
      { key: "contact", name: "contact", href: "/contact/" },
    ],
    meta: {
      defaultDescription:
        "Fullstack Developer from Aguascalientes, Mexico. Building enterprise applications, AI integrations, and web projects with JavaScript, React, and TypeScript.",
      skipToContent: "Skip to content",
      logoAriaLabel: "Carlos Rangel home",
      menuToggleAriaLabel: "Toggle navigation",
      primaryNavAriaLabel: "Primary navigation",
      footerNavAriaLabel: "Footer navigation",
      languageSwitcherAriaLabel: "Language selector",
      switchToEnLabel: "Switch language to English",
      switchToEsLabel: "Switch language to Spanish",
      bannerPrimaryAlt:
        "Carlos Rangel at his software engineering desk with dual VS Code monitors",
      bannerSecondaryAlt:
        "Carlos Rangel coding at a dual-monitor dark developer workstation",
    },
    identity: {
      firstName: "Carlos",
      fullName: "Carlos Rangel",
      location: "Aguascalientes, México",
      country: "México",
      occupation: "Fullstack Developer",
      hobbies: ["playing videogames", "reading poetry", "judo", "gym"],
      skills: commonSkills,
      learning: commonLearning,
      happy: true,
    },
    heroRoles: [
      "_fullstack developer",
      "_react & next.js dev",
      "_software developer",
    ],
    intro:
      "...Enterprise applications, hands-on web projects, and a habit of learning by building.",
    pageIntro:
      "...I'm Carlos Rangel, a fullstack developer from Aguascalientes, Mexico. My work spans enterprise applications, responsive interfaces, and personal web projects.",
    experienceHeadline:
      "...I build and maintain enterprise applications, connect interfaces to data, and use AI to support my development work",
    aboutLorem:
      "...At Benchmark Gensuite, I develop client-specific functionality, resolve defects, and contribute to integrations with company AI models. My professional stack includes ColdFusion, SQL Server, JavaScript, jQuery, React, and Next.js. Outside work, I'm developing Digital Invitations with React, TypeScript, Laravel, and PostgreSQL. I'm also collaborating with two developers on Huellita, a pet adoption and lost-and-found platform, focusing on the web frontend and supporting database work while my teammates handle backend and mobile development. Both projects are in development.",
    bodyCopy:
      "...My path into development includes WordPress implementation, React and Next.js interfaces, and enterprise fullstack work. I use AI-assisted programming to investigate unfamiliar code, assess dependencies, and automate recurring tasks with reusable skills. I work with teammates and project leads to clarify requirements and communicate progress.",
    serviceCopy:
      "...I turn requirements into working web functionality, from responsive interfaces and WordPress sites to application features and API integrations. My experience includes client customizations, data fetching, troubleshooting, and maintaining existing applications.",
    portfolioCategories: [
      "all projects",
      "wordpress",
      "next.js",
      "react",
      "full-stack",
    ],
    portfolioProjects: [
      {
        slug: "project-1",
        name: "PREP 2024",
        category: "next.js",
        categories: ["next.js"],
        description:
          "Responsive Next.js interfaces, data fetching, and reusable components for Aguascalientes' preliminary electoral results platform.",
        image:
          "https://micaminodev.com/wp-content/uploads/Prep_2024_portada.webp",
        fallbackImage: "/images/prep_portada.webp",
        liveUrl: "https://prep2024.ieeags.mx/ayuntamientos",
        jobplace: "Instituto Estatal Electoral de Aguascalientes",
      },
      {
        slug: "physios",
        name: "Revista Physios",
        category: "wordpress",
        categories: ["wordpress", "full-stack"],
        description:
          "Webflow to WordPress CMS migration for a Mexican scientific and academic digital magazine, with ACF, multi-author editorial fields, media transfer, and legacy URL redirects.",
        image: "/images/physios_portada.png",
        liveUrl: "https://physios.mx/",
        jobplace: "Revista Physios (Freelance)",
      },
      {
        slug: "property-pulse",
        name: "Property Pulse",
        category: "full-stack",
        categories: ["next.js", "full-stack"],
        description:
          "A course-based Next.js rental app with server rendering, MongoDB, Google sign-in, listing management, and Cloudinary images.",
        image:
          "https://micaminodev.com/wp-content/uploads/Property_pulse.webp",
        liveUrl: "https://property-pulse-sable.vercel.app/",
      },
      {
        slug: "github-finder",
        name: "GitHub Finder",
        category: "react",
        categories: ["react"],
        description:
          "A course-based React app for searching GitHub users and exploring profiles with the GitHub API, Tailwind CSS, and DaisyUI.",
        image: "https://micaminodev.com/wp-content/uploads/GitHub_Finder.webp",
        liveUrl: "https://github-finder-sand-five.vercel.app/",
      },
      {
        slug: "house-marketplace",
        name: "House Marketplace",
        category: "full-stack",
        categories: ["react", "full-stack"],
        description:
          "A course-based React property app with Firebase, Firestore, protected routes, and Google sign-in for sale and rental listings.",
        image:
          "https://micaminodev.com/wp-content/uploads/House_Marketplace.webp",
        liveUrl: "https://house-marketplace-roan-nine.vercel.app/",
      },
    ],
    servicesList: [
      {
        name: "webflow to wordpress migration",
        description:
          "...Structured Webflow to WordPress migrations covering responsive design recreation, CMS collections, ACF/custom post types, multi-author editorial models, images, SEO metadata and 301 redirects.",
        href: "/services/webflow-to-wordpress-migration/",
        ctaLabel: "{view_migration_service ↗}",
      },
      "wordpress websites",
      "application maintenance",
      "front-end development",
      "fullstack development",
    ],
    homeFeaturedServices: [
      {
        label: "_webflow to wordpress migration",
        href: "/services/webflow-to-wordpress-migration/",
      },
      { label: "_wordpress implementer", href: "/services/" },
      { label: "_front-end developer", href: "/services/" },
      { label: "_fullstack developer", href: "/services/" },
    ],
    experienceList: [
      {
        start: "Sep 2024",
        end: "Present",
        company: "benchmark gensuite",
        role: "PRODUCT (FULLSTACK) DEVELOPER",
        description:
          "...Joined as a Product (Fullstack) Developer Associate in September 2024 and progressed to Product (Fullstack) Developer in October 2025. I build client-specific features, resolve application defects, and contribute to company AI model integrations using ColdFusion, SQL Server, JavaScript, and jQuery. I also create reusable AI skills and use AI-assisted analysis to assess legacy code changes with monitoring.",
      },
      {
        start: "Feb 2024",
        end: "Jul 2024",
        company: "iee aguascalientes",
        role: "FRONTEND DEVELOPER",
        description:
          "...Developed responsive interfaces for PREP 2024 at Instituto Estatal Electoral de Aguascalientes with React, Next.js, and Tailwind CSS. Built dynamic components, integrated data fetching, and contributed reusable search, filter, and electoral map components.",
      },
      {
        start: "Jan 2021",
        end: "Jan 2024",
        company: "freelance",
        role: "WORDPRESS IMPLEMENTER",
        description:
          "...Built business websites, online stores, and e-learning sites with WordPress. Configured themes and plugins for SEO, performance, security, and forms to meet each client's requirements.",
      },
      {
        start: "Dec 2022",
        end: "Jun 2023",
        company: "bloom digitals",
        role: "WORDPRESS IMPLEMENTER",
        description:
          "...Implemented WordPress websites remotely with WPBakery and related themes and plugins, turning website requirements into configured pages and functionality.",
      },
    ],
    driveValues: [
      {
        symbol: "{/}",
        name: "team work",
        copy: "...I clarify requirements with project leads, share progress, and coordinate contributions with teammates;",
      },
      {
        symbol: "{!}",
        name: "innovation",
        copy: "...I explore AI model integrations and create reusable AI skills to automate recurring development tasks;",
      },
      {
        symbol: "{#}",
        name: "excellence",
        copy: "...I investigate defects, trace dependencies, and assess the impact of changes before updating existing applications;",
      },
      {
        symbol: "{%}",
        name: "hard work",
        copy: "...I keep learning through hands-on projects, from a digital invitations platform to collaborative work on Huellita;",
      },
    ],
    resumeSkills: [
      {
        symbol: "{/}",
        name: "html & css",
        copy: "...Professional experience building responsive interfaces with HTML, CSS, Bootstrap, and Tailwind CSS, plus WordPress sites for businesses, stores, and e-learning;",
      },
      {
        symbol: "{!}",
        name: "javascript & react",
        copy: "...Professional work with JavaScript, jQuery, React, and Next.js. Personal and collaborative projects extend that work with TypeScript and Vite;",
      },
      {
        symbol: "{#}",
        name: "backend & apis",
        copy: "...ColdFusion enterprise development and AI model integration at work. Project experience with PHP/Laravel, REST APIs, session authentication, and an OpenAPI-generated TypeScript client;",
      },
      {
        symbol: "{%}",
        name: "databases & tools",
        copy: "...SQL Server in professional applications; PostgreSQL, Docker, and Git in projects. AI-assisted programming and reusable skills support code analysis and recurring development tasks;",
      },
    ],
    tagLabels: {
      astro: "astro",
      blogging: "blogging",
      "learning in public": "learning in public",
      successes: "successes",
      setbacks: "setbacks",
      community: "community",
      "Open-Source": "Open-Source",
    },
    contactForm: {
      nameLabel: "Name",
      namePlaceholder: "_name *",
      emailLabel: "Email",
      emailPlaceholder: "_email *",
      messageLabel: "Message",
      messagePlaceholder: "_message *",
      submitLabel: "Send",
      feedbackSent:
        "// Demo message received locally. No email has been sent.",
    },
    portfolioGallery: {
      categoriesAriaLabel: "Project categories",
      categoryLabels: {
        "all projects": "all projects",
        wordpress: "wordpress",
        "next.js": "next.js",
        react: "react",
        "full-stack": "full-stack",
      },
      projectPrefix: "PROJECT",
      viewProjectPrefix: "View",
      previewAltSuffix: "project preview",
      enlargedPreviewAltSuffix: "enlarged preview",
      details: "{details}",
      liveDemo: "{live_demo ↗}",
      dialogFallbackLabel: "Project preview",
      projectSuffix: "project",
      closeProjectAriaLabel: "Close project",
      readCaseStudy: "{read_case_study}",
      openLiveSite: "{open_live_site ↗}",
      projectsBasePath: "/projects",
    },
    pages: {
      home: {
        pageTitle: "_home",
        heroEyebrow: "// HI, I'M CARLOS RANGEL, A...",
        exploreAboutAria: "Explore about me",
        aboutHeading: "about_me",
        aboutHeadingText: "...I am a programmer from Aguascalientes, México.",
        aboutCopyHeadline:
          "...I'm Carlos Rangel, a fullstack developer building enterprise applications and web projects with JavaScript, React, and backend technologies;",
        aboutCopyBody:
          "...At Benchmark Gensuite, I build client-specific features, resolve defects, and contribute to AI model integrations. My own projects use React, TypeScript, Laravel, and PostgreSQL. I'm open to international remote roles or hybrid opportunities in Mexico.",
        readMore: "{read_more}",
        downloadCv: "{download_cv ↗}",
        portfolioHeading: "portfolio",
        allProjects: "{all_projects}",
        blogHeading: "blog",
        blogHeadingText:
          "...This is where I post about my journey learning Astro, Next.js, ThreeJS, Python and more.",
        byAuthorPrefix: "// BY ",
        allPosts: "{all_posts}",
        servicesHeading: "services",
        allServices: "{all_services}",
        contactHeading: "contact_me",
      },
      about: {
        pageTitle: "_about",
        description:
          "About Carlos Rangel — Fullstack Developer from Aguascalientes, Mexico, working on enterprise applications, AI integrations, and web projects.",
        codeTitle: "about_me",
        doodleAriaLabel: "Carlos Rangel doodle — visit LinkedIn profile",
        factsHeading: "facts_about_me",
        factsHeadingText:
          "...Here are a few facts about me, my skills, and what I am currently learning.",
        identityTitle: "identity",
        quickFactsLabel: "// QUICK FACTS",
        factNamePrefix: "My name is",
        factLocationPrefix: "I live in",
        factLocationMiddle: "and work as a",
        factLocationSuffix:
          "I'm open to international remote roles or hybrid opportunities in Mexico.",
        factHobbiesPrefix: "My hobbies are:",
        factHobbiesSuffix: ", and reading scary books in my free time.",
        factEducation:
          "My educational background is in Mechatronics Engineering at Universidad Politécnica de Aguascalientes.",
        happyNote:
          "// I keep learning through personal and collaborative projects!",
        skillsTitle: "my_skills",
        stackLabel: "// STACK & TECHNOLOGIES",
        learningTitle: "learning",
        exploringLabel: "// CURRENTLY EXPLORING",
        driveHeading: "what drives my work",
      },
      portfolio: {
        pageTitle: "_portfolio",
        description:
          "Portfolio projects by Carlos Rangel: PREP 2024, Revista Physios, Property Pulse, GitHub Finder, and House Marketplace.",
        codeTitle: "portfolio",
      },
      blog: {
        pageTitle: "_blog",
        description:
          "Carlos Rangel's technical blog about Astro, Next.js, Three.js, Python, and open-source contributions.",
        codeTitle: "blog",
        intro:
          "...This is where I will post about my journey learning Astro, Next.js, ThreeJS, Python and more.",
        browseTags: "{browse_tags}",
        rssFeed: "{rss_feed}",
        byAuthorPrefix: "// BY ",
        readPost: "{read_post ↗}",
      },
      tags: {
        pageTitle: "_tags",
        description: "Browse all blog post tags on Carlos Rangel Dev.",
        codeTitle: "tags",
        intro: "...Browse blog posts filtered by topic and technology.",
        allPosts: "{all_posts}",
        allTags: "{all_tags}",
        tagDescription: (tagLabel: string) =>
          `Blog posts tagged with ${tagLabel}.`,
        showingPosts: (count: number, tagLabel: string) =>
          `...Showing ${count} ${count === 1 ? "post" : "posts"} tagged with "${tagLabel}".`,
      },
      services: {
        pageTitle: "_services",
        description:
          "Webflow to WordPress migration, WordPress websites, application maintenance, frontend development, and fullstack web development by Carlos Rangel.",
        codeTitle: "services",
        featuredEyebrow: "// FEATURED SERVICE // CMS & TECHNICAL SEO",
        featuredTitle: "Webflow to WordPress Migration",
        featuredDescription:
          "Move your pages, CMS collections, articles, images and editorial structure from Webflow to WordPress with ACF, custom post types, URL mapping and 301 redirects.",
        featuredMeta:
          "Starting from $150 USD (Essential) · $450 USD (Professional) · $1,250 USD (Advanced CMS) · Custom Enterprise",
        featuredCta: "{explore_migration_service}",
      },
      resume: {
        pageTitle: "_resume",
        description:
          "Resume, experience, and technical skills of Carlos Rangel.",
        codeTitle: "resume",
        introSuffix:
          "My current projects, Digital Invitations and Huellita, are both in development. They extend my experience with React, TypeScript, PostgreSQL, and Docker through personal and collaborative work.",
        downloadCv: "{download_cv ↗}",
        experienceHeading: "experience",
        skillsHeading: "skills",
        skillsIntro:
          "...Technologies from my professional work, alongside tools I use in personal and collaborative projects.",
      },
      contact: {
        pageTitle: "_contact",
        description:
          "Contact Carlos Rangel, a Fullstack Developer in Aguascalientes, Mexico, open to international remote roles or hybrid opportunities in Mexico.",
        codeTitle: "contact",
        phoneLabel: "PHONE",
        phoneValue: "Available on request",
        emailLabel: "EMAIL",
        addressLabel: "ADDRESS",
      },
      postLayout: {
        backToBlog: "<-- _back_to_blog",
        publishedLabel: "published",
        authorLabel: "author",
      },
      projectLayout: {
        backToPortfolio: "<-- _back_to_portfolio",
        workingAtLabel: "working_at",
        liveDemo: "{ live_demo ↗ }",
      },
      notFound: {
        pageTitle: "404",
        message: "Page not found.",
        returnHome: "Return _home",
      },
      rss: {
        title: "Carlos Rangel Dev | Blog",
        description:
          "Technical blog about Astro, Next.js, Three.js, Python, and open-source contributions.",
        language: "en-us",
      },
    },
  },
  es: {
    navLinks: [
      { key: "home", name: "inicio", href: "/es/" },
      { key: "about", name: "sobre_mí", href: "/es/about/" },
      { key: "portfolio", name: "portafolio", href: "/es/portfolio/" },
      { key: "blog", name: "blog", href: "/es/blog/" },
      { key: "tags", name: "etiquetas", href: "/es/tags/" },
      { key: "services", name: "servicios", href: "/es/services/" },
      { key: "resume", name: "cv", href: "/es/resume/" },
      { key: "contact", name: "contacto", href: "/es/contact/" },
    ],
    meta: {
      defaultDescription:
        "Desarrollador Fullstack de Aguascalientes, México. Construyo aplicaciones empresariales, integraciones con IA y proyectos web con JavaScript, React y TypeScript.",
      skipToContent: "Saltar al contenido",
      logoAriaLabel: "Inicio de Carlos Rangel",
      menuToggleAriaLabel: "Abrir o cerrar navegación",
      primaryNavAriaLabel: "Navegación principal",
      footerNavAriaLabel: "Navegación del pie de página",
      languageSwitcherAriaLabel: "Selector de idioma",
      switchToEnLabel: "Cambiar idioma a inglés",
      switchToEsLabel: "Cambiar idioma a español",
      bannerPrimaryAlt:
        "Carlos Rangel en su escritorio de ingeniería de software con dos monitores de VS Code",
      bannerSecondaryAlt:
        "Carlos Rangel programando en una estación de trabajo oscura con dos monitores",
    },
    identity: {
      firstName: "Carlos",
      fullName: "Carlos Rangel",
      location: "Aguascalientes, México",
      country: "México",
      occupation: "Desarrollador Fullstack",
      hobbies: ["jugar videojuegos", "leer poesía", "judo", "gimnasio"],
      skills: commonSkills,
      learning: commonLearning,
      happy: true,
    },
    heroRoles: [
      "_desarrollador fullstack",
      "_dev react y next.js",
      "_desarrollador de software",
    ],
    intro:
      "...Aplicaciones empresariales, proyectos web prácticos y el hábito de aprender construyendo.",
    pageIntro:
      "...Soy Carlos Rangel, desarrollador fullstack de Aguascalientes, México. Mi trabajo abarca aplicaciones empresariales, interfaces responsivas y proyectos web personales.",
    experienceHeadline:
      "...Construyo y mantengo aplicaciones empresariales, conecto interfaces con datos y uso IA para impulsar mi trabajo de desarrollo",
    aboutLorem:
      "...En Benchmark Gensuite desarrollo funcionalidades específicas para clientes, resuelvo defectos y contribuyo a integraciones con modelos de IA de la empresa. Mi stack profesional incluye ColdFusion, SQL Server, JavaScript, jQuery, React y Next.js. Fuera del trabajo estoy desarrollando Invitaciones Digitales con React, TypeScript, Laravel y PostgreSQL. También colaboro con dos desarrolladores en Huellita, una plataforma de adopción y búsqueda de mascotas extraviadas, enfocado en el frontend web y apoyando en base de datos mientras mis compañeros llevan el backend y la app móvil. Ambos proyectos están en desarrollo.",
    bodyCopy:
      "...Mi trayectoria en desarrollo incluye implementación en WordPress, interfaces con React y Next.js, y trabajo fullstack empresarial. Utilizo programación asistida por IA para investigar código desconocido, evaluar dependencias y automatizar tareas recurrentes con habilidades reutilizables. Trabajo con compañeros y líderes de proyecto para aclarar requerimientos y comunicar avances.",
    serviceCopy:
      "...Convierto requerimientos en funcionalidad web real, desde interfaces responsivas y sitios en WordPress hasta módulos de aplicación e integraciones con APIs. Mi experiencia incluye personalizaciones para clientes, consumo de datos, resolución de incidencias y mantenimiento de aplicaciones existentes.",
    portfolioCategories: [
      "all projects",
      "wordpress",
      "next.js",
      "react",
      "full-stack",
    ],
    portfolioProjects: [
      {
        slug: "project-1",
        name: "PREP 2024",
        category: "next.js",
        categories: ["next.js"],
        description:
          "Interfaces responsivas en Next.js, consumo de datos y componentes reutilizables para la plataforma de resultados electorales preliminares de Aguascalientes.",
        image:
          "https://micaminodev.com/wp-content/uploads/Prep_2024_portada.webp",
        fallbackImage: "/images/prep_portada.webp",
        liveUrl: "https://prep2024.ieeags.mx/ayuntamientos",
        jobplace: "Instituto Estatal Electoral de Aguascalientes",
      },
      {
        slug: "physios",
        name: "Revista Physios",
        category: "wordpress",
        categories: ["wordpress", "full-stack"],
        description:
          "Migración CMS de Webflow a WordPress para una revista digital científica y académica mexicana, con ACF, campos editoriales multiautor, imágenes y redirecciones de URLs heredadas.",
        image: "/images/physios_portada.png",
        liveUrl: "https://physios.mx/",
        jobplace: "Revista Physios (Freelance)",
      },
      {
        slug: "property-pulse",
        name: "Property Pulse",
        category: "full-stack",
        categories: ["next.js", "full-stack"],
        description:
          "Aplicación de renta de propiedades en Next.js hecha en curso, con renderizado en servidor, MongoDB, inicio de sesión con Google, gestión de anuncios e imágenes en Cloudinary.",
        image:
          "https://micaminodev.com/wp-content/uploads/Property_pulse.webp",
        liveUrl: "https://property-pulse-sable.vercel.app/",
      },
      {
        slug: "github-finder",
        name: "GitHub Finder",
        category: "react",
        categories: ["react"],
        description:
          "Aplicación en React hecha en curso para buscar usuarios de GitHub y explorar perfiles usando la API de GitHub, Tailwind CSS y DaisyUI.",
        image: "https://micaminodev.com/wp-content/uploads/GitHub_Finder.webp",
        liveUrl: "https://github-finder-sand-five.vercel.app/",
      },
      {
        slug: "house-marketplace",
        name: "House Marketplace",
        category: "full-stack",
        categories: ["react", "full-stack"],
        description:
          "Aplicación inmobiliaria en React hecha en curso con Firebase, Firestore, rutas protegidas e inicio de sesión con Google para propiedades en venta y renta.",
        image:
          "https://micaminodev.com/wp-content/uploads/House_Marketplace.webp",
        liveUrl: "https://house-marketplace-roan-nine.vercel.app/",
      },
    ],
    servicesList: [
      {
        name: "migración de webflow a wordpress",
        description:
          "...Migraciones estructuradas de Webflow a WordPress que incluyen diseño responsivo, colecciones CMS, ACF/custom post types, modelos editoriales multiautor, imágenes, metadatos SEO y redirecciones 301.",
        href: "/services/webflow-to-wordpress-migration/",
        ctaLabel: "{ver_servicio_de_migración ↗}",
      },
      "sitios web wordpress",
      "mantenimiento de aplicaciones",
      "desarrollo front-end",
      "desarrollo fullstack",
    ],
    homeFeaturedServices: [
      {
        label: "_migración webflow a wordpress",
        href: "/services/webflow-to-wordpress-migration/",
      },
      { label: "_implementador wordpress", href: "/services/" },
      { label: "_desarrollador front-end", href: "/services/" },
      { label: "_desarrollador fullstack", href: "/services/" },
    ],
    experienceList: [
      {
        start: "Sep 2024",
        end: "Actualidad",
        company: "benchmark gensuite",
        role: "DESARROLLADOR DE PRODUCTO (FULLSTACK)",
        description:
          "...Ingresé como Product (Fullstack) Developer Associate en septiembre de 2024 y ascendí a Product (Fullstack) Developer en octubre de 2025. Desarrollo funcionalidades específicas para clientes, resuelvo defectos en aplicaciones y contribuyo a integraciones con modelos de IA de la empresa usando ColdFusion, SQL Server, JavaScript y jQuery. También creo habilidades reutilizables de IA y utilizo análisis asistido por IA para evaluar cambios en código legado con monitoreo.",
      },
      {
        start: "Feb 2024",
        end: "Jul 2024",
        company: "iee aguascalientes",
        role: "DESARROLLADOR FRONTEND",
        description:
          "...Desarrollé interfaces responsivas para el PREP 2024 en el Instituto Estatal Electoral de Aguascalientes con React, Next.js y Tailwind CSS. Construí componentes dinámicos, integré el consumo de datos y aporté componentes reutilizables de búsqueda, filtrado y mapas electorales.",
      },
      {
        start: "Ene 2021",
        end: "Ene 2024",
        company: "freelance",
        role: "IMPLEMENTADOR WORDPRESS",
        description:
          "...Construí sitios web empresariales, tiendas en línea y plataformas de e-learning con WordPress. Configuré temas y plugins para SEO, rendimiento, seguridad y formularios adaptados a los requerimientos de cada cliente.",
      },
      {
        start: "Dic 2022",
        end: "Jun 2023",
        company: "bloom digitals",
        role: "IMPLEMENTADOR WORDPRESS",
        description:
          "...Implementé sitios web en WordPress de forma remota con WPBakery y temas y plugins relacionados, transformando requerimientos en páginas y funcionalidades configuradas.",
      },
    ],
    driveValues: [
      {
        symbol: "{/}",
        name: "trabajo en equipo",
        copy: "...Aclaro requerimientos con líderes de proyecto, comparto avances y coordino contribuciones con mis compañeros;",
      },
      {
        symbol: "{!}",
        name: "innovación",
        copy: "...Exploro integraciones con modelos de IA y creo habilidades reutilizables de IA para automatizar tareas recurrentes de desarrollo;",
      },
      {
        symbol: "{#}",
        name: "excelencia",
        copy: "...Investigo defectos, rastreo dependencias y evalúo el impacto de los cambios antes de actualizar aplicaciones existentes;",
      },
      {
        symbol: "{%}",
        name: "dedicación",
        copy: "...Sigo aprendiendo mediante proyectos prácticos, desde una plataforma de invitaciones digitales hasta el trabajo colaborativo en Huellita;",
      },
    ],
    resumeSkills: [
      {
        symbol: "{/}",
        name: "html y css",
        copy: "...Experiencia profesional creando interfaces responsivas con HTML, CSS, Bootstrap y Tailwind CSS, además de sitios en WordPress para empresas, tiendas y e-learning;",
      },
      {
        symbol: "{!}",
        name: "javascript y react",
        copy: "...Trabajo profesional con JavaScript, jQuery, React y Next.js. Mis proyectos personales y colaborativos amplían esa base con TypeScript y Vite;",
      },
      {
        symbol: "{#}",
        name: "backend y apis",
        copy: "...Desarrollo empresarial con ColdFusion e integración de modelos de IA en el trabajo. Experiencia en proyectos con PHP/Laravel, APIs REST, autenticación por sesión y cliente TypeScript generado con OpenAPI;",
      },
      {
        symbol: "{%}",
        name: "bases de datos y herramientas",
        copy: "...SQL Server en aplicaciones profesionales; PostgreSQL, Docker y Git en proyectos. La programación asistida por IA y habilidades reutilizables apoyan el análisis de código y tareas recurrentes;",
      },
    ],
    tagLabels: {
      astro: "astro",
      blogging: "blogging",
      "learning in public": "aprendiendo en público",
      successes: "logros",
      setbacks: "retos",
      community: "comunidad",
      "Open-Source": "código abierto",
    },
    contactForm: {
      nameLabel: "Nombre",
      namePlaceholder: "_nombre *",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "_correo *",
      messageLabel: "Mensaje",
      messagePlaceholder: "_mensaje *",
      submitLabel: "Enviar",
      feedbackSent:
        "// Mensaje de demostración recibido localmente. No se envió ningún correo.",
    },
    portfolioGallery: {
      categoriesAriaLabel: "Categorías de proyectos",
      categoryLabels: {
        "all projects": "todos los proyectos",
        wordpress: "wordpress",
        "next.js": "next.js",
        react: "react",
        "full-stack": "full-stack",
      },
      projectPrefix: "PROYECTO",
      viewProjectPrefix: "Ver",
      previewAltSuffix: "vista previa del proyecto",
      enlargedPreviewAltSuffix: "vista ampliada",
      details: "{detalles}",
      liveDemo: "{demo_en_vivo ↗}",
      dialogFallbackLabel: "Vista previa del proyecto",
      projectSuffix: "proyecto",
      closeProjectAriaLabel: "Cerrar proyecto",
      readCaseStudy: "{leer_caso_de_estudio}",
      openLiveSite: "{abrir_sitio ↗}",
      projectsBasePath: "/es/projects",
    },
    pages: {
      home: {
        pageTitle: "_inicio",
        heroEyebrow: "// HOLA, SOY CARLOS RANGEL, UN...",
        exploreAboutAria: "Explorar sobre mí",
        aboutHeading: "sobre_mí",
        aboutHeadingText: "...Soy un programador de Aguascalientes, México.",
        aboutCopyHeadline:
          "...Soy Carlos Rangel, desarrollador fullstack creando aplicaciones empresariales y proyectos web con JavaScript, React y tecnologías backend;",
        aboutCopyBody:
          "...En Benchmark Gensuite desarrollo funcionalidades específicas para clientes, resuelvo defectos y contribuyo a integraciones con modelos de IA. Mis proyectos propios usan React, TypeScript, Laravel y PostgreSQL. Estoy abierto a roles remotos internacionales u oportunidades híbridas en México.",
        readMore: "{leer_más}",
        downloadCv: "{descargar_cv ↗}",
        portfolioHeading: "portafolio",
        allProjects: "{todos_los_proyectos}",
        blogHeading: "blog",
        blogHeadingText:
          "...Aquí publico sobre mi camino aprendiendo Astro, Next.js, ThreeJS, Python y más.",
        byAuthorPrefix: "// POR ",
        allPosts: "{todos_los_artículos}",
        servicesHeading: "servicios",
        allServices: "{todos_los_servicios}",
        contactHeading: "contáctame",
      },
      about: {
        pageTitle: "_sobre_mí",
        description:
          "Sobre Carlos Rangel — Desarrollador Fullstack de Aguascalientes, México, trabajando en aplicaciones empresariales, integraciones con IA y proyectos web.",
        codeTitle: "sobre_mí",
        doodleAriaLabel: "Ilustración de Carlos Rangel — visitar perfil de LinkedIn",
        factsHeading: "datos_sobre_mí",
        factsHeadingText:
          "...Aquí hay algunos datos sobre mí, mis habilidades y lo que estoy aprendiendo actualmente.",
        identityTitle: "identidad",
        quickFactsLabel: "// DATOS RÁPIDOS",
        factNamePrefix: "Mi nombre es",
        factLocationPrefix: "Vivo en",
        factLocationMiddle: "y trabajo como",
        factLocationSuffix:
          "Estoy abierto a roles remotos internacionales u oportunidades híbridas en México.",
        factHobbiesPrefix: "Mis pasatiempos son:",
        factHobbiesSuffix: ", y leer libros de terror en mi tiempo libre.",
        factEducation:
          "Mi formación académica es en Ingeniería Mecatrónica en la Universidad Politécnica de Aguascalientes.",
        happyNote:
          "// ¡Sigo aprendiendo a través de proyectos personales y colaborativos!",
        skillsTitle: "mis_habilidades",
        stackLabel: "// STACK Y TECNOLOGÍAS",
        learningTitle: "aprendiendo",
        exploringLabel: "// EXPLORANDO ACTUALMENTE",
        driveHeading: "lo que impulsa mi trabajo",
      },
      portfolio: {
        pageTitle: "_portafolio",
        description:
          "Proyectos de portafolio de Carlos Rangel: PREP 2024, Revista Physios, Property Pulse, GitHub Finder y House Marketplace.",
        codeTitle: "portafolio",
      },
      blog: {
        pageTitle: "_blog",
        description:
          "Blog técnico de Carlos Rangel sobre Astro, Next.js, Three.js, Python y contribuciones de código abierto.",
        codeTitle: "blog",
        intro:
          "...Aquí compartiré mi camino aprendiendo Astro, Next.js, ThreeJS, Python y más.",
        browseTags: "{explorar_etiquetas}",
        rssFeed: "{feed_rss}",
        byAuthorPrefix: "// POR ",
        readPost: "{leer_artículo ↗}",
      },
      tags: {
        pageTitle: "_etiquetas",
        description: "Explora todas las etiquetas del blog en Carlos Rangel Dev.",
        codeTitle: "etiquetas",
        intro: "...Explora los artículos del blog filtrados por tema y tecnología.",
        allPosts: "{todos_los_artículos}",
        allTags: "{todas_las_etiquetas}",
        tagDescription: (tagLabel: string) =>
          `Artículos del blog etiquetados con ${tagLabel}.`,
        showingPosts: (count: number, tagLabel: string) =>
          `...Mostrando ${count} ${count === 1 ? "artículo" : "artículos"} con la etiqueta "${tagLabel}".`,
      },
      services: {
        pageTitle: "_servicios",
        description:
          "Migración de Webflow a WordPress, sitios web en WordPress, mantenimiento de aplicaciones, desarrollo frontend y desarrollo web fullstack por Carlos Rangel.",
        codeTitle: "servicios",
        featuredEyebrow: "// SERVICIO DESTACADO // CMS Y SEO TÉCNICO",
        featuredTitle: "Migración de Webflow a WordPress",
        featuredDescription:
          "Traslada tus páginas, colecciones CMS, artículos, imágenes y estructura editorial de Webflow a WordPress con ACF, custom post types, mapeo de URLs y redirecciones 301.",
        featuredMeta:
          "Desde $150 USD (Esencial) · $450 USD (Profesional) · $1,250 USD (CMS Avanzada) · Empresarial a medida",
        featuredCta: "{ver_servicio_de_migración}",
      },
      resume: {
        pageTitle: "_cv",
        description:
          "Currículum, experiencia y habilidades técnicas de Carlos Rangel.",
        codeTitle: "currículum",
        introSuffix:
          "Mis proyectos actuales, Invitaciones Digitales y Huellita, están en desarrollo. Ambos amplían mi experiencia con React, TypeScript, PostgreSQL y Docker mediante trabajo personal y colaborativo.",
        downloadCv: "{descargar_cv ↗}",
        experienceHeading: "experiencia",
        skillsHeading: "habilidades",
        skillsIntro:
          "...Tecnologías de mi experiencia profesional junto con herramientas que uso en proyectos personales y colaborativos.",
      },
      contact: {
        pageTitle: "_contacto",
        description:
          "Contacta a Carlos Rangel, Desarrollador Fullstack en Aguascalientes, México, abierto a roles remotos internacionales u oportunidades híbridas en México.",
        codeTitle: "contacto",
        phoneLabel: "TELÉFONO",
        phoneValue: "Disponible bajo solicitud",
        emailLabel: "CORREO",
        addressLabel: "UBICACIÓN",
      },
      postLayout: {
        backToBlog: "<-- _volver_al_blog",
        publishedLabel: "publicado",
        authorLabel: "autor",
      },
      projectLayout: {
        backToPortfolio: "<-- _volver_al_portafolio",
        workingAtLabel: "lugar",
        liveDemo: "{ demo_en_vivo ↗ }",
      },
      notFound: {
        pageTitle: "404",
        message: "Página no encontrada.",
        returnHome: "Volver al _inicio",
      },
      rss: {
        title: "Carlos Rangel Dev | Blog",
        description:
          "Blog técnico sobre Astro, Next.js, Three.js, Python y contribuciones de código abierto.",
        language: "es-mx",
      },
    },
  },
};

export function getSiteData(locale: Locale): LocalizedSiteData {
  return translations[locale] ?? translations.en;
}

export function getTagLabel(tag: string, locale: Locale): string {
  const data = getSiteData(locale);
  return data.tagLabels[tag] ?? tag;
}
