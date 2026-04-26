const header = document.querySelector(".site-header");

if (header) {
  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    header.dataset.scrolled = currentScrollY > 20 ? "true" : "false";
  });
}

const revealTargets = document.querySelectorAll(
  ".badges, .section-head, .service-card, .story-grid, .process article, .testimonial-grid article, .visit-grid"
);

revealTargets.forEach((target) => target.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealTargets.forEach((target) => observer.observe(target));
