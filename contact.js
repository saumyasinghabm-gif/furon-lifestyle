const contactForm = document.getElementById("contactForm");
const contactFormStatus = document.getElementById("contactFormStatus");

if (contactForm && contactFormStatus) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    contactFormStatus.textContent = "";

    const interests = contactForm.querySelectorAll('input[name="interest"]:checked');
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }
    if (!interests.length) {
      contactFormStatus.textContent = "Please select at least one area of interest.";
      contactForm.querySelector('input[name="interest"]').focus();
      return;
    }

    contactFormStatus.textContent = "Demo form only: connect a form backend or business email before publishing to receive enquiries.";
  });
}
