function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("mobile-nav");
  if (!toggle || !nav) return;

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

document.addEventListener("astro:page-load", initMenu);
