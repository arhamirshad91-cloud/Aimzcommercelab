/* Beginner edit area: the service copy lives together here so it is easy to update. */
const services = [
  { title: "Product Research & Sourcing", detail: "We pressure-test demand, competition, margins and supplier fit so your next product has a clear path to a healthy launch.", points: ["Demand & keyword signals", "Supplier shortlist", "Margin model"], icon: "⌕" },
  { title: "Listing & SEO Optimization", detail: "From keyword architecture to image sequencing, we make every detail of your listing earn its place and speak to the customer behind the query.", points: ["Keyword mapping", "Conversion copy", "Creative direction"], icon: "⌕" },
  { title: "PPC Campaign Management", detail: "Our PPC team works from the numbers: clean structures, disciplined harvesting and bid decisions tied to your break-even ACoS.", points: ["Campaign architecture", "Search-term harvesting", "Profit-led bidding"], icon: "⌁" },
  { title: "Inventory & Order Management", detail: "Forecasting, replenishment signals and daily order hygiene keep your best work from being undone by a preventable stockout.", points: ["Demand forecasting", "Replenishment planning", "Order issue triage"], icon: "▦" },
  { title: "Customer Support & Account Health", detail: "Responsive customer care and proactive case management keep experience strong and account health moving in the right direction.", points: ["Customer response desk", "Case management", "Health monitoring"], icon: "✓" }
];

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const toggle = document.querySelector("[data-mobile-toggle]");

  const closeMenu = () => {
    body.classList.remove("nav-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
    }
  };

  if (toggle) {
    toggle.addEventListener("click", () => {
      const isOpen = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
  }

  document.querySelectorAll("[data-scroll-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || !targetId.startsWith("#")) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", targetId);
    });
  });

  // Reveal sections as the reader reaches them. This stays still for reduced-motion visitors.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  const buttons = document.querySelectorAll("[data-service]");
  const detail = document.querySelector("[data-service-detail]");
  const icon = document.querySelector("[data-service-icon]");
  const number = document.querySelector("[data-service-number]");
  const title = document.querySelector("[data-service-title]");
  const description = document.querySelector("[data-service-description]");
  const points = document.querySelector("[data-service-points]");

  const selectService = (index) => {
    const service = services[index];
    buttons.forEach((button) => {
      const selected = button.dataset.service === String(index);
      button.classList.toggle("active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    if (!service || !detail) return;
    detail.classList.add("updating");
    window.setTimeout(() => {
      icon.textContent = service.icon;
      number.textContent = `Service 0${index + 1}`;
      title.textContent = service.title;
      description.textContent = service.detail;
      points.innerHTML = service.points.map((point) => `<span>✓&nbsp; ${point}</span>`).join("");
      detail.classList.remove("updating");
    }, 120);
  };
  buttons.forEach((button) => button.addEventListener("click", () => selectService(Number(button.dataset.service))));
  selectService(0);

  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });

  const form = document.querySelector("#audit-form");
  const formDefault = document.querySelector("[data-form-default]");
  const formSuccess = document.querySelector("[data-form-success]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      // This is a front-end demo: no form data leaves the browser.
      form.reset();
      formDefault.hidden = true;
      formSuccess.hidden = false;
      formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
});