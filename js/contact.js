import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import Alpine from 'alpinejs';
import { db } from "./firestore-config.js";

// collection ref
const colRef = collection(db, "contacts");

window.Alpine = Alpine
document.addEventListener("alpine:init", () => {
 function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 }

 Alpine.data("signupForm", () => ({
  name: "",
  email: "",
  message: "",
  errors: {},
  success: false,

  validateForm() {
   this.errors = {};

   if (this.name.length < 3) {
    this.errors.name = "name must be at least 3 characters";
   }
   if (this.email.length < 3) {
    this.errors.email = "Please provide a valid email address";
   } else if (!isValidEmail(this.email)) {
    this.errors.email = "Invalid email address";
   }
   if (this.message.length < 10) {
    this.errors.message = "Message must be at least 10 characters";
   }
  },

  submitForm($event) {
   this.validateForm();

   if (Object.keys(this.errors).length === 0) {
    addDoc(colRef, {
     name: this.name,
     email: this.email,
     message: this.message,
     createdAt: serverTimestamp(),
    })
     .then(() => {
      $event.target.reset();
      this.success = true;
     })
     .catch((err) => {
      console.log(err.message);
     });
   }
  },
 }));
});

Alpine.start()
