class PostsGallery {
 constructor() {
  (this.filterButtons = document.querySelectorAll(".filter-btn")),
   (this.galleryCards = document.querySelectorAll(".gallery-card")),
   (this.loadMoreBtn = document.getElementById("loadMoreBtn")),
   (this.postsGrid = document.getElementById("postsGrid")),
   (this.maxVisibleCards = 6),
   (this.currentFilter = "all"),
   this.init();
 }
 init() {
  this.setupEventListeners(),
   this.showInitialCards(),
   this.updateLoadMoreButton();
 }
 setupEventListeners() {
  this.filterButtons.forEach((t) => {
   t.addEventListener("click", (e) => {
    e.preventDefault(), this.handleFilterClick(t);
    console.log(`Filter clicked: ${t.getAttribute("data-filter")}`);
   });
  }),
   this.loadMoreBtn.addEventListener("click", (t) => {
    t.preventDefault(), this.handleLoadMore();
   }),
   this.galleryCards.forEach((t) => {
    t.addEventListener("click", () => {
     const e = t.querySelector(".gallery-card__title").textContent;
     console.log(`Clicked on gallery post: ${e}`), this.animateCardClick(t);
    }),
     (t.tabIndex = 0),
     t.addEventListener("keydown", (e) => {
      ("Enter" !== e.key && " " !== e.key) || (e.preventDefault(), t.click());
     });
   });
 }
 showInitialCards() {
  this.galleryCards.forEach((t, e) => {
   e < this.maxVisibleCards
    ? (t.classList.remove("hidden"),
      setTimeout(() => {
       t.classList.add("filtering-in");
      }, 100 * e))
    : t.classList.add("hidden");
  });
 }
 handleFilterClick(t) {
  this.filterButtons.forEach((t) => t.classList.remove("selected")),
   t.classList.add("selected");
  const e = t.getAttribute("data-filter");
  (this.currentFilter = e),
   this.animateButtonClick(t),
   this.filterCards(e),
   setTimeout(() => {
    this.updateLoadMoreButton();
   }, 400);
 }
 filterCards(t) {
  let e = 0;
  this.galleryCards.forEach((s, i) => {
   const a = s.getAttribute("data-category");
   ("all" === t || a === t) && e < this.maxVisibleCards
    ? (s.classList.remove("filtering-out", "hidden"),
      setTimeout(() => {
       s.classList.add("filtering-in");
      }, 50 * i),
      e++)
    : (s.classList.remove("filtering-in"),
      s.classList.add("filtering-out"),
      setTimeout(() => {
       s.classList.add("hidden"), s.classList.remove("filtering-out");
      }, 300));
  });
 }
 handleLoadMore() {
  this.animateLoadMoreClick();
  Array.from(this.galleryCards)
   .filter((t) => {
    const e = t.getAttribute("data-category"),
     s = "all" === this.currentFilter || e === this.currentFilter,
     i = t.classList.contains("hidden");
    return s && i;
   })
   .slice(0, this.maxVisibleCards)
   .forEach((t, e) => {
    setTimeout(() => {
     t.classList.remove("hidden"), t.classList.add("filtering-in");
    }, 100 * e);
   }),
   setTimeout(() => {
    this.updateLoadMoreButton();
   }, 600);
 }
 updateLoadMoreButton() {
  Array.from(this.galleryCards).filter((t) => {
   const e = t.getAttribute("data-category"),
    s = "all" === this.currentFilter || e === this.currentFilter,
    i = t.classList.contains("hidden");
   return s && i;
  }).length > 0
   ? this.loadMoreBtn.classList.remove("hidden")
   : this.loadMoreBtn.classList.add("hidden");
 }
 animateButtonClick(t) {
  (t.style.transform = "translateY(-2px) scale(0.95)"),
   setTimeout(() => {
    t.style.transform = "";
   }, 150);
 }
 animateLoadMoreClick() {
  this.loadMoreBtn.classList.add("loading"),
   (this.loadMoreBtn.style.transform = "translateY(-2px) scale(0.98)"),
   setTimeout(() => {
    this.loadMoreBtn.classList.remove("loading"),
     (this.loadMoreBtn.style.transform = "");
   }, 600);
 }
 animateCardClick(t) {
  t.getBoundingClientRect();
  const e = document.createElement("div");
  (e.style.cssText =
   "\n      position: absolute;\n      border-radius: 50%;\n      background: rgba(37, 99, 235, 0.3);\n      transform: scale(0);\n      animation: ripple 0.6s linear;\n      left: 50%;\n      top: 50%;\n      width: 20px;\n      height: 20px;\n      pointer-events: none;\n      z-index: 10;\n      margin-left: -10px;\n      margin-top: -10px;\n    "),
   (t.style.position = "relative"),
   t.appendChild(e),
   setTimeout(() => {
    e.remove();
   }, 600),
   (t.style.animation = "cardBounce 0.3s ease-out"),
   setTimeout(() => {
    t.style.animation = "";
   }, 300);
 }
}
function initGalleryScrollAnimations() {
 const t = document.querySelectorAll(".gallery-card"),
  e = new IntersectionObserver(
   (t) => {
    t.forEach((t) => {
     t.isIntersecting && t.target.classList.add("fade-in");
    });
   },
   { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );
 t.forEach((t) => {
  e.observe(t);
 });
}
document.addEventListener("DOMContentLoaded", function () {
 new PostsGallery();
 initGalleryScrollAnimations();
});
const galleryStyle = document.createElement("style");
(galleryStyle.textContent =
 "\n  @keyframes ripple {\n    to {\n      transform: scale(4);\n      opacity: 0;\n    }\n  }\n  \n  @keyframes cardBounce {\n    0% { transform: translateY(-8px) scale(1.02); }\n    50% { transform: translateY(-12px) scale(1.03); }\n    100% { transform: translateY(-8px) scale(1.02); }\n  }\n"),
 document.head.appendChild(galleryStyle);
