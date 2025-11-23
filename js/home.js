window.addEventListener("load", function () {
 window.scrollTo(0, 0);
});

document.addEventListener("DOMContentLoaded", () => {
 // Header hide effect
 const header = document.querySelector(".header");
 const headerHeight = header.offsetHeight;
 let lastScrollY = window.scrollY;
 let ticking = false;

 function updateHeaderPosition() {
  const scrolled = window.scrollY;
  const translateY = Math.min(scrolled, headerHeight);

  // Move the entire header up
  header.style.transform = `translate3d(0, -${translateY}px, 0)`;

  // Adjust the parallax effect for the background
  const parallaxSpeed = 0.5;
  const imageTranslate = Math.max(0, scrolled * parallaxSpeed);
  header.querySelector(
   ".header__parallax img"
  ).style.transform = `translate3d(0, ${imageTranslate}px, 0)`;

  lastScrollY = scrolled;
  ticking = false;
 }

 // Initial position check
 updateHeaderPosition();

 window.addEventListener("scroll", () => {
  if (!ticking) {
   window.requestAnimationFrame(() => {
    updateHeaderPosition();
   });
   ticking = true;
  }
 });
});

// Add smooth scrolling behavior
document.documentElement.style.scrollBehavior = "smooth";

// Performance optimization: throttle scroll events
function throttle(func, wait) {
 let timeout;
 return function executedFunction(...args) {
  const later = () => {
   clearTimeout(timeout);
   func(...args);
  };
  clearTimeout(timeout);
  timeout = setTimeout(later, wait);
 };
}

// Apply throttling to scroll events
const throttledScroll = throttle(() => {
 // Any additional scroll-based animations can go here
}, 16); // ~60fps

window.addEventListener("scroll", throttledScroll);
