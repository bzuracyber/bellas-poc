const header = document.querySelector(".site-header");

if (header) {
  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    header.dataset.scrolled = currentScrollY > 20 ? "true" : "false";
  });
}
