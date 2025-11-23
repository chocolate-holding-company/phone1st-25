import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firestore-config.js";

const colRef = collection(db, "contacts");

const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameGroup = document.getElementById("nameGroup");
const emailGroup = document.getElementById("emailGroup");
const messageGroup = document.getElementById("messageGroup");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const messageBox = document.getElementById("messageBox");

// --- Validation Functions ---
function showError(group, errorElement, message) {
 group.classList.add("error");
 group.classList.remove("success");
 errorElement.textContent = message;
 errorElement.style.display = "block";
}

function showSuccess(group, errorElement) {
 group.classList.remove("error");
 group.classList.add("success");
 errorElement.textContent = "";
 errorElement.style.display = "none";
}

function validateName() {
 if (nameInput.value.trim() === "") {
  showError(nameGroup, nameError, "Name is required.");
  return false;
 }
 showSuccess(nameGroup, nameError);
 return true;
}

function validateEmail() {
 const email = emailInput.value.trim();
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 if (email === "") {
  showError(emailGroup, emailError, "Email is required.");
  return false;
 } else if (!emailRegex.test(email)) {
  showError(emailGroup, emailError, "Please enter a valid email address.");
  return false;
 }
 showSuccess(emailGroup, emailError);
 return true;
}

function validateMessage() {
 if (messageInput.value.trim() === "" || messageInput.value.length < 15) {
  showError(messageGroup, messageError, "A message of at least 15 characters.");
  return false;
 }
 showSuccess(messageGroup, messageError);
 return true;
}

function validateForm() {
 const isNameValid = validateName();
 const isEmailValid = validateEmail();
 const isMessageValid = validateMessage();
 return isNameValid && isEmailValid && isMessageValid;
}

function resetForm() {
 contactForm.reset(); // Clears form fields
 // Clear all validation feedback
 [nameGroup, emailGroup, messageGroup].forEach((group) => {
  group.classList.remove("error", "success");
 });
 [nameError, emailError, messageError].forEach((error) => {
  error.textContent = "";
  error.style.display = "none";
 });
}

function showMessageBox(message, isSuccess = true) {
 messageBox.textContent = message;
 // Corrected: Use direct hex color codes instead of var(--css-variable) in JS style assignment
 messageBox.style.backgroundColor = isSuccess ? "#22c55e" : "#ef4444";
 messageBox.classList.add("active");

 // Automatically hide after 3 seconds
 setTimeout(() => {
  messageBox.classList.remove("active");
 }, 5000);
}

// Real-time validation on input change
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

contactForm.addEventListener("submit", (e) => {
 e.preventDefault(); // Prevent actual form submission

 if (validateForm()) {
  // Form is valid, you can now process the data
  // For demonstration, we'll just log and show a success message
  // console.log("Form Submitted Successfully!");
  // console.log("Name:", nameInput.value);
  // console.log("Email:", emailInput.value);
  // console.log("Message:", messageInput.value);
  addDoc(colRef, {
   name: nameInput.value,
   email: emailInput.value,
   message: messageInput.value,
   createdAt: serverTimestamp(),
  }).catch((err) => {
   console.log(err.message);
  });

  showMessageBox(
   "Thank you for your message! We will get back to you shortly."
  );
  setTimeout(() => {
   resetForm();
  }, 2000);
 } else {
  showMessageBox("Please correct the errors in the form.", false);
 }
});
