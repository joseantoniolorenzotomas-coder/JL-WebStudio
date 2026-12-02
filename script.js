// JL Web Studio — navegación móvil y pequeños detalles
(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Cierra otras preguntas frecuentes al abrir una nueva.
  const questions = document.querySelectorAll(".faq-list details");
  questions.forEach((question) => {
    question.addEventListener("toggle", () => {
      if (!question.open) return;
      questions.forEach((other) => {
        if (other !== question) other.open = false;
      });
    });
  });
})();
