const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const langButtons = document.querySelectorAll(".lang-btn");
const localizedInputs = document.querySelectorAll("[data-placeholder-en]");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const lang = button.dataset.lang;

    document.body.classList.remove("lang-en-active", "lang-fr-active", "lang-ar-active");
    document.body.classList.add(
      lang === "fr" ? "lang-fr-active" : lang === "ar" ? "lang-ar-active" : "lang-en-active"
    );

    langButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    updateLanguageContent(lang);
  });
});

function updateLanguageContent(lang) {
  localizedInputs.forEach((input) => {
    const placeholder =
      lang === "fr"
        ? input.dataset.placeholderFr
        : lang === "ar"
          ? input.dataset.placeholderAr
          : input.dataset.placeholderEn;

    if (placeholder) {
      input.placeholder = placeholder;
    }
  });
}

updateLanguageContent("fr");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.18 }
);

document
  .querySelectorAll(".section, .hero-copy, .hero-visual")
  .forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
