const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("[data-category]").forEach(card => {
  card.addEventListener("click", () => {
    document.getElementById("categorySelect").value = card.dataset.category;
  });
});

const form = document.getElementById("inquiryForm");
const status = document.getElementById("formStatus");

if (form && status) form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const subject = encodeURIComponent("FURON LIFESTYLE website inquiry");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCompany: ${data.get("company") || "Not provided"}\nCategory: ${data.get("category")}\n\nRequirements:\n${data.get("message")}`
  );

  // Replace the placeholder below with the client's real inquiry email.
  const inquiryEmail = "YOUR-EMAIL@example.com";
  if (inquiryEmail === "YOUR-EMAIL@example.com") {
    status.textContent = "Demo only: replace YOUR-EMAIL@example.com in script.js with the client's real email to open an email draft.";
    return;
  }

  window.location.href = `mailto:${inquiryEmail}?subject=${subject}&body=${body}`;
});
