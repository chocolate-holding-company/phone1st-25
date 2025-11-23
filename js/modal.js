document.addEventListener("DOMContentLoaded", () => {
 const contactLink = document.getElementById("contactLink");
 const privacyLink = document.getElementById("privacyLink");
 const contactModal = document.getElementById("contactModal");
 const privacyModal = document.getElementById("privacyModal");
 const closeModalBtn = document.getElementById("closeModalBtn");
 const closePrivacyBtn = document.getElementById("closePrivacyBtn");

 // --- Modal Functions ---
 function openModal() {
  contactModal.classList.add("active");
  document.body.style.overflow = "hidden"; //stop body scrolling
 }

 // --- Modal Functions ---
 function openModalPrivacy() {
  privacyModal.classList.add("active");
  document.body.style.overflow = "hidden"; // Prevent scrolling body when modal is open
 }

 function closeModal() {
  contactModal.classList.remove("active");
  document.body.style.overflow = ""; // Restore body scrolling
 }

 function closeModalPrivacy() {
  privacyModal.classList.remove("active");
  document.body.style.overflow = ""; // Restore body scrolling
 }

 // --- Event Listeners ---
 contactLink.addEventListener("click", (e) => {
  e.preventDefault(); // Prevent default link behavior
  openModal();
 });

 privacyLink.addEventListener("click", (e) => {
  e.preventDefault(); // Prevent default link behavior
  openModalPrivacy();
 });

 closeModalBtn.addEventListener("click", closeModal);

 contactModal.addEventListener("click", (e) => {
  // Close modal if clicking outside the content
  if (e.target === contactModal) {
   closeModal();
  }
 });

 privacyModal.addEventListener("click", (e) => {
  // Close modal if clicking outside the content
  if (e.target === privacyModal) {
   closeModalPrivacy();
  }
 });

 closePrivacyBtn.addEventListener("click", closeModalPrivacy);

 function closeModal() {
  contactModal.classList.add("closing");
  contactModal.addEventListener("animationend", function handler() {
   contactModal.classList.remove("active", "closing");
   document.body.style.overflow = "";
   contactModal.removeEventListener("animationend", handler);
  });
 }

 function closeModalPrivacy() {
  privacyModal.classList.add("closing");
  privacyModal.addEventListener("animationend", function handler() {
   privacyModal.classList.remove("active", "closing");
   document.body.style.overflow = "";
   privacyModal.removeEventListener("animationend", handler);
  });
 }
});
