const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const appointmentForm = document.getElementById("appointmentForm");
const formNote = document.getElementById("formNote");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
});

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const treatment = document.getElementById("treatment").value;
  const message = document.getElementById("message").value.trim();

  const clinicWhatsAppNumber = "919999999999";

  const whatsappMessage = `Hello Vraj Group of Dental, I want to book an appointment.%0A%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ATreatment: ${encodeURIComponent(treatment)}%0AMessage: ${encodeURIComponent(message || "No message")}`;

  formNote.textContent = "Opening WhatsApp enquiry...";

  window.open(`https://wa.me/${clinicWhatsAppNumber}?text=${whatsappMessage}`, "_blank");

  appointmentForm.reset();

  setTimeout(() => {
    formNote.textContent = "";
  }, 4000);
});
