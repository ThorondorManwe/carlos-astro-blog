function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("mobile-nav");
  if (toggle && nav) {
    const setOpen = (isOpen) => {
      nav.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "×" : "☰";
    };

    setOpen(false);

    toggle.onclick = () => {
      const isOpen = nav.classList.contains("open");
      setOpen(!isOpen);
    };

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    nav.onkeydown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.focus();
      }
    };
  }

  document.querySelectorAll(".lang-switcher a").forEach((link) => {
    link.addEventListener("click", () => {
      const targetLang = link.getAttribute("data-lang");
      if (targetLang) {
        try {
          localStorage.setItem("preferred-lang", targetLang);
        } catch {
          // ignore storage errors
        }
      }
      if (window.location.search) {
        const href = link.getAttribute("href");
        if (href && !href.includes("?")) {
          link.setAttribute("href", `${href}${window.location.search}`);
        }
      }
    });
  });
}

document.addEventListener("astro:page-load", initMenu);
