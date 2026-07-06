(() => {
  document.documentElement.classList.add("js-enabled");

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const menuLinks = document.querySelectorAll("[data-nav-link]");
  const revealItems = document.querySelectorAll(".reveal");
  const particleField = document.querySelector("[data-particles]");
  const stage = document.querySelector("[data-stage]");
  const year = document.querySelector("[data-year]");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile navigation is intentionally small: no routing framework needed.
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navLinks.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("nav-open", !isOpen);
    });

    navLinks.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLAnchorElement)) return;

      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
      navLinks.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    });
  }

  // Active links follow the currently visible section.
  if ("IntersectionObserver" in window && menuLinks.length) {
    const sections = [...menuLinks]
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          menuLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Reveal animation keeps the page calm while still feeling responsive.
  if ("IntersectionObserver" in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.18 }
    );

    revealItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        item.classList.add("is-visible");
        return;
      }
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Lightweight generated particles avoid hard-coded markup noise in the HTML.
  if (particleField) {
    const particleTypes = ["particle--triangle", "particle--diamond", "particle--ring"];
    const particleCount = window.matchMedia("(max-width: 560px)").matches ? 16 : 30;

    for (let index = 0; index < particleCount; index += 1) {
      const particle = document.createElement("span");
      const isCyan = index % 2 === 0;
      const size = 6 + Math.round(Math.random() * 16);
      const type = particleTypes[index % particleTypes.length];

      particle.className = `particle ${type}`;
      particle.style.setProperty("--size", `${size}px`);
      particle.style.setProperty("--x", `${Math.random() * 100}%`);
      particle.style.setProperty("--y", `${Math.random() * 88}%`);
      particle.style.setProperty("--rotate", `${Math.random() * 180}deg`);
      particle.style.setProperty("--duration", `${5 + Math.random() * 7}s`);
      particle.style.setProperty("--delay", `${Math.random() * -8}s`);
      particle.style.setProperty("--drift-x", `${Math.round((Math.random() - 0.5) * 42)}px`);
      particle.style.setProperty("--drift-y", `${Math.round((Math.random() - 0.5) * 54)}px`);
      particle.style.setProperty("--particle-color", isCyan ? "rgba(0, 229, 255, 0.62)" : "rgba(212, 71, 255, 0.58)");
      particle.style.setProperty("--particle-glow", isCyan ? "rgba(0, 229, 255, 0.46)" : "rgba(212, 71, 255, 0.4)");

      particleField.appendChild(particle);
    }
  }

  // The Reflector banner reacts subtly to pointer position by moving the glow center.
  if (stage) {
    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;

      stage.style.setProperty("--stage-x", `${x.toFixed(1)}%`);
      stage.style.setProperty("--stage-y", `${y.toFixed(1)}%`);
    });

    stage.addEventListener("pointerleave", () => {
      stage.style.removeProperty("--stage-x");
      stage.style.removeProperty("--stage-y");
    });
  }
})();
