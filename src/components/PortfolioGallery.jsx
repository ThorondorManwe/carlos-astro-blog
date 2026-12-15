import { useEffect, useRef, useState } from "react";

const defaultLabels = {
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
};

export default function PortfolioGallery({
  items,
  categories = [],
  home = false,
  labels = defaultLabels,
}) {
  const copy = { ...defaultLabels, ...labels };
  const [filter, setFilter] = useState("all projects");
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    if (home || categories.length === 0) return;
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("category");
      if (cat && categories.includes(cat)) {
        setFilter(cat);
      } else {
        setFilter("all projects");
      }
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [home, categories]);

  function selectCategory(category) {
    setFilter(category);
    const url = new URL(window.location.href);
    if (category === "all projects") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }
    window.history.pushState({}, "", url.toString());
  }

  function show(project, e) {
    openerRef.current = e.currentTarget;
    setSelected(project);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
    setSelected(null);
    openerRef.current?.focus();
  }

  const visibleItems =
    home || filter === "all projects"
      ? items
      : items.filter(
          (p) =>
            p.category === filter ||
            (Array.isArray(p.categories) && p.categories.includes(filter)),
        );

  return (
    <>
      {!home && categories.length > 0 && (
        <div className="filters" aria-label={copy.categoriesAriaLabel}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => selectCategory(category)}
            >
              {copy.categoryLabels?.[category] ?? category}
            </button>
          ))}
        </div>
      )}

      <div className={home ? "featured-grid" : "project-grid"}>
        {visibleItems.map((project, index) => (
          <article key={project.slug} className="cyber-card">
            <div className="cyber-card-meta" aria-hidden="true">
              <span>{`/// ${copy.projectPrefix}_${String(index + 1).padStart(2, "0")}`}</span>
              <span className="cyber-card-cat">{`[${project.category.toUpperCase()}]`}</span>
            </div>
            <button
              type="button"
              className="project-image"
              onClick={(e) => show(project, e)}
              aria-label={`${copy.viewProjectPrefix} ${project.name}`}
            >
              <img
                src={project.image}
                alt={`${project.name} ${copy.previewAltSuffix}`}
                loading="lazy"
                onError={(e) => {
                  if (
                    project.fallbackImage &&
                    e.currentTarget.src !== project.fallbackImage
                  ) {
                    e.currentTarget.src = project.fallbackImage;
                  }
                }}
              />
              <span className="image-overlay">
                // {project.name} <b>↗</b>
              </span>
            </button>

            <h3 className="project-card-title">
              <a href={`${copy.projectsBasePath}/${project.slug}/`}>
                {`{ ${project.name} }`}
              </a>
            </h3>
            <p className="project-card-desc">// {project.description}</p>
            <span className="cyber-dash" aria-hidden="true" />
            <div className="project-card-actions">
              <a href={`${copy.projectsBasePath}/${project.slug}/`}>
                {copy.details}
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.liveDemo}
              </a>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onCancel={() => {
          setSelected(null);
          openerRef.current?.focus();
        }}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label={
          selected
            ? `${selected.name} ${copy.projectSuffix}`
            : copy.dialogFallbackLabel
        }
      >
        <button
          type="button"
          className="dialog-close"
          aria-label={copy.closeProjectAriaLabel}
          onClick={close}
        >
          ×
        </button>
        {selected && (
          <>
            <img
              src={selected.image}
              alt={`${selected.name} ${copy.enlargedPreviewAltSuffix}`}
              onError={(e) => {
                if (
                  selected.fallbackImage &&
                  e.currentTarget.src !== selected.fallbackImage
                ) {
                  e.currentTarget.src = selected.fallbackImage;
                }
              }}
            />
            <h2>// {selected.name}</h2>
            <p className="dialog-category">
              {selected.categories?.join(" · ") || selected.category}
            </p>
            <p>{selected.description}</p>
            <div className="dialog-actions">
              <a
                className="outline-link"
                href={`${copy.projectsBasePath}/${selected.slug}/`}
              >
                {copy.readCaseStudy}
              </a>
              <a
                className="outline-link secondary"
                href={selected.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.openLiveSite}
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
