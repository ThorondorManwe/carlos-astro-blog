export interface NavItem {
  name: string;
  href: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  category: string;
  categories: string[];
  description: string;
  image: string;
  fallbackImage?: string;
  liveUrl: string;
  jobplace?: string;
}

export const navLinks: NavItem[] = [
  { name: "home", href: "/" },
  { name: "about", href: "/about/" },
  { name: "portfolio", href: "/portfolio/" },
  { name: "blog", href: "/blog/" },
  { name: "tags", href: "/tags/" },
  { name: "services", href: "/services/" },
  { name: "resume", href: "/resume/" },
  { name: "contact", href: "/contact/" },
];

export const socials = [
  {
    label: "GitHub",
    symbol: "gh",
    href: "https://www.github.com/ThorondorManwe",
  },
  {
    label: "LinkedIn",
    symbol: "in",
    href: "https://www.linkedin.com/in/carlos-rangel-dev/",
  },
  {
    label: "Twitter",
    symbol: "𝕏",
    href: "https://www.twitter.com/CarlosRanghul",
  },
  {
    label: "Facebook",
    symbol: "f",
    href: "https://www.facebook.com/ranghulcarlos",
  },
];

export const cvUrl =
  "https://drive.google.com/file/d/1bm7KByEU9Ox6pb1GXYq6qQhd4fGpKIpr/view?usp=sharing";

export const identity = {
  firstName: "Carlos",
  fullName: "Carlos Rangel",
  location: "Aguascalientes, México",
  country: "México",
  occupation: "Fullstack Developer",
  hobbies: ["playing videogames", "reading poetry", "judo", "gym"],
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "ColdFusion",
    "SQL Server",
    "jQuery",
    "WordPress",
  ],
  learning: ["TypeScript", "Laravel", "PostgreSQL", "Docker"],
  happy: true,
};

export const heroRoles = [
  "_fullstack developer",
  "_react & next.js dev",
  "_software developer",
];

// Shared introductions and professional profile copy
export const intro =
  "...Enterprise applications, hands-on web projects, and a habit of learning by building.";

export const pageIntro =
  "...I'm Carlos Rangel, a fullstack developer from Aguascalientes, Mexico. My work spans enterprise applications, responsive interfaces, and personal web projects.";

export const experienceHeadline =
  "...I build and maintain enterprise applications, connect interfaces to data, and use AI to support my development work";

export const aboutLorem =
  "...At Benchmark Gensuite, I develop client-specific functionality, resolve defects, and contribute to integrations with company AI models. My professional stack includes ColdFusion, SQL Server, JavaScript, jQuery, React, and Next.js. Outside work, I'm developing Digital Invitations with React, TypeScript, Laravel, and PostgreSQL. I'm also collaborating with two developers on Huellita, a pet adoption and lost-and-found platform, focusing on the web frontend and supporting database work while my teammates handle backend and mobile development. Both projects are in development.";

export const bodyCopy =
  "...My path into development includes WordPress implementation, React and Next.js interfaces, and enterprise fullstack work. I use AI-assisted programming to investigate unfamiliar code, assess dependencies, and automate recurring tasks with reusable skills. I work with teammates and project leads to clarify requirements and communicate progress.";

export const serviceCopy =
  "...I turn requirements into working web functionality, from responsive interfaces and WordPress sites to application features and API integrations. My experience includes client customizations, data fetching, troubleshooting, and maintaining existing applications.";

export const portfolioCategories = [
  "all projects",
  "wordpress",
  "next.js",
  "react",
  "full-stack",
];

export const portfolioProjects: ProjectItem[] = [
  {
    slug: "project-1",
    name: "PREP 2024",
    category: "next.js",
    categories: ["next.js"],
    description:
      "Responsive Next.js interfaces, data fetching, and reusable components for Aguascalientes' preliminary electoral results platform.",
    image: "https://micaminodev.com/wp-content/uploads/Prep_2024_portada.webp",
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
    image: "https://micaminodev.com/wp-content/uploads/Property_pulse.webp",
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
    image: "https://micaminodev.com/wp-content/uploads/House_Marketplace.webp",
    liveUrl: "https://house-marketplace-roan-nine.vercel.app/",
  },
];

export const servicesList = [
  "wordpress websites",
  "application maintenance",
  "front-end development",
  "fullstack development",
];

export const experienceList = [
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
];

export const driveValues = [
  { symbol: "{/}", name: "team work", copy: "...I clarify requirements with project leads, share progress, and coordinate contributions with teammates;" },
  { symbol: "{!}", name: "innovation", copy: "...I explore AI model integrations and create reusable AI skills to automate recurring development tasks;" },
  { symbol: "{#}", name: "excellence", copy: "...I investigate defects, trace dependencies, and assess the impact of changes before updating existing applications;" },
  { symbol: "{%}", name: "hard work", copy: "...I keep learning through hands-on projects, from a digital invitations platform to collaborative work on Huellita;" },
];

export const resumeSkills = [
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
];
