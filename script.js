// SETUP: Replace the WhatsApp number below with the salon's international number.
const SALON_WHATSAPP = "REPLACE_WITH_COUNTRY_CODE_AND_NUMBER"; // digits only, e.g. 447700900123

const modal = document.getElementById("bookingModal");
const form = document.getElementById("bookingForm");
const serviceSelect = document.getElementById("serviceSelect");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

document.getElementById("year").textContent = new Date().getFullYear();
const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
document.getElementById("bookingDate").min = localDate;

function openBooking(service = "") {
  if (service) serviceSelect.value = service;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}
function closeBooking() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}
document.querySelectorAll("[data-book]").forEach(button => button.addEventListener("click", () => openBooking()));
document.querySelectorAll("[data-book-service]").forEach(button => button.addEventListener("click", () => openBooking(button.dataset.bookService)));
document.getElementById("modalClose").addEventListener("click", closeBooking);
modal.addEventListener("click", event => { if (event.target === modal) closeBooking(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeBooking(); });

menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const waFloat = document.getElementById("whatsappFloat");
waFloat.href = SALON_WHATSAPP.startsWith("REPLACE")
  ? "https://www.instagram.com/threadandbeauty26/"
  : `https://wa.me/${SALON_WHATSAPP}`;
waFloat.target = "_blank";
waFloat.rel = "noreferrer";

form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    "Hello Thread & Beauty, I'd like to request an appointment.",
    `Name: ${data.get("name")}`,
    `Contact: ${data.get("contact")}`,
    `Service: ${data.get("service")}`,
    `Preferred date: ${data.get("date")}`,
    `Preferred time: ${data.get("time")}`,
    `Notes: ${data.get("notes") || "None"}`
  ].join("\n");
  if (SALON_WHATSAPP.startsWith("REPLACE")) {
    alert("Demo booking form is ready. Please add the salon's WhatsApp number in script.js before publishing. Your request details:\n\n" + message);
    return;
  }
  window.open(`https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  closeBooking();
});
