const searchInput = document.querySelector("#destination-search");
const destinationCards = [...document.querySelectorAll(".destination-card")];
const emptyState = document.querySelector("#empty-state");
const resultsCount = document.querySelector("#results-count");

function filterDestinations() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  destinationCards.forEach((card) => {
    const matches = card.dataset.destination.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  emptyState.hidden = visibleCount !== 0;
  resultsCount.textContent = query ? `${visibleCount} ${visibleCount === 1 ? "place" : "places"} found` : "";
}

searchInput.addEventListener("input", filterDestinations);

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
    document.querySelector("#destinations").scrollIntoView({ behavior: "smooth" });
  }
});

document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(saved));
    button.textContent = saved ? "♥" : "♡";
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("open");
  });
});

const enquiryForm = document.querySelector("#enquiry-form");
const formMessage = document.querySelector("#form-message");
const fields = [
  { input: document.querySelector("#name"), error: document.querySelector("#name-error"), message: "Please enter your name (at least 2 characters)." },
  { input: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
  { input: document.querySelector("#destination"), error: document.querySelector("#destination-error"), message: "Please choose a destination." }
];

function validateField(field) {
  const value = field.input.value.trim();
  let isValid = field.input.checkValidity();

  if (field.input.id === "name") {
    isValid = value.length >= 2;
  } else if (field.input.id === "email") {
    isValid = value.length > 0 && field.input.checkValidity();
  } else {
    isValid = value.length > 0;
  }

  field.input.setAttribute("aria-invalid", String(!isValid));
  field.error.textContent = isValid ? "" : field.message;
  return isValid;
}

fields.forEach((field) => {
  field.input.addEventListener("blur", () => validateField(field));
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") validateField(field);
    formMessage.textContent = "";
    formMessage.classList.remove("error");
  });
  field.input.addEventListener("change", () => validateField(field));
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isFormValid = fields.map(validateField).every(Boolean);

  if (!isFormValid) {
    formMessage.textContent = "A couple of details need your attention above.";
    formMessage.classList.add("error");
    fields.find((field) => field.input.getAttribute("aria-invalid") === "true").input.focus();
    return;
  }

  const travellerName = document.querySelector("#name").value.trim();
  formMessage.textContent = `Thanks, ${travellerName}! Your enquiry is ready. We'll be in touch soon.`;
  formMessage.classList.remove("error");
  enquiryForm.reset();
  fields.forEach((field) => {
    field.input.removeAttribute("aria-invalid");
    field.error.textContent = "";
  });
});