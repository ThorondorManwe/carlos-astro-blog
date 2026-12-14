import { useEffect, useRef, useState } from "react";

export default function PortfolioGallery({
  items,
  categories = [],
  home = false,
}) {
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
        <div className="filters" aria-label="Project categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={filter === category}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <div className={home ? "featured-grid" : "project-grid"}>
        {visibleItems.map((project, index) => (
          <article key={project.slug} className="cyber-card">
            <div className="cyber-card-meta" aria-hidden="true">
              <span>{`/// PROJECT_${String(index + 1).padStart(2, "0")}`}</span>
              <span className="cyber-card-cat">{`[${project.category.toUpperCase()}]`}</span>
            </div>
            <button
              type="button"
              className="project-image"
              onClick={(e) => show(project, e)}
              aria-label={`View ${project.name}`}
            >
              <img
                src={project.image}
                alt={`${project.name} project preview`}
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
              <a href={`/projects/${project.slug}/`}>{`{ ${project.name} }`}</a>
            </h3>
            <p className="project-card-desc">// {project.description}</p>
            <span className="cyber-dash" aria-hidden="true" />
            <div className="project-card-actions">
              <a href={`/projects/${project.slug}/`}>{"{details}"}</a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {"{live_demo ↗}"}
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
        aria-label={selected ? `${selected.name} project` : "Project preview"}
      >
        <button
          type="button"
          className="dialog-close"
          aria-label="Close project"
          onClick={close}
        >
          ×
        </button>
        {selected && (
          <>
            <img
              src={selected.image}
              alt={`${selected.name} enlarged preview`}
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
              <a className="outline-link" href={`/projects/${selected.slug}/`}>
                {"{read_case_study}"}
              </a>
              <a
                className="outline-link secondary"
                href={selected.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {"{open_live_site ↗}"}
              </a>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
