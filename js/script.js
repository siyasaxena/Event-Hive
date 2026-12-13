// CampusVibe — navigation, event filters and front-end form interactions.
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".year")
    .forEach((el) => (el.textContent = new Date().getFullYear()));

  const toggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }),
    );
  }

  // Event category filtering.
  const filterButtons = document.querySelectorAll(".filter-btn");
  const eventCards = document.querySelectorAll(".listing-grid [data-category]");
  filterButtons.forEach((button) =>
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      eventCards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    }),
  );

  // Preselect an event when arriving from an event card.
  const eventSelect = document.querySelector("#eventSelect");
  if (eventSelect) {
    const requestedEvent = new URLSearchParams(window.location.search).get(
      "event",
    );
    if (
      requestedEvent &&
      [...eventSelect.options].some(
        (option) =>
          option.value === requestedEvent || option.text === requestedEvent,
      )
    ) {
      eventSelect.value = requestedEvent;
    }
  }

  // Demo registration: client-side validation + localStorage only.
  const registrationForm = document.querySelector("#registrationForm");
  if (registrationForm) {
    registrationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.querySelector("#registrationMessage");
      if (!registrationForm.checkValidity()) {
        registrationForm.reportValidity();
        message.textContent = "Please complete all required fields correctly.";
        message.className = "form-message error";
        return;
      }
      const data = Object.fromEntries(new FormData(registrationForm).entries());
      delete data.consent;
      const registrations = JSON.parse(
        localStorage.getItem("campusVibeRegistrations") || "[]",
      );
      registrations.push({ ...data, submittedAt: new Date().toISOString() });
      localStorage.setItem(
        "campusVibeRegistrations",
        JSON.stringify(registrations),
      );
      registrationForm.reset();
      message.textContent =
        "You're on the list! Your demo registration has been saved in this browser.";
      message.className = "form-message success";
    });
  }

  // Demo contact form: confirms locally; no email is sent.
  const contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.querySelector("#contactMessage");
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        message.textContent = "Please complete the form before sending.";
        message.className = "form-message error";
        return;
      }
      const messages = JSON.parse(
        localStorage.getItem("campusVibeMessages") || "[]",
      );
      messages.push({
        ...Object.fromEntries(new FormData(contactForm).entries()),
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem("campusVibeMessages", JSON.stringify(messages));
      contactForm.reset();
      message.textContent =
        "Thanks! Your demo message has been saved in this browser (not emailed).";
      message.className = "form-message success";
    });
  }
});
