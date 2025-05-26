//Loader
function spinner() {
 const spin = document.getElementById("loader-wrapper");
 setTimeout(function () {
  spin.classList.add("loaded");
 }, 100);
}

//Back to Top
class Backtotop {
 constructor() {
  this.backbutton = document.getElementById("topBtn");
 }

 init() {
  window.onscroll =
   ("scroll",
   () => {
    if (
     document.body.scrollTop > 20 ||
     document.documentElement.scrollTop > 20
    ) {
     this.backbutton.style.display = "block";
    } else {
     this.backbutton.style.display = "none";
    }
   });

  this.backbutton.addEventListener("click", () => {
   this.top();
  });
 }

 top() {
  if (document.body.scrollTop != 0 || document.documentElement.scrollTop != 0) {
   window.scrollBy(0, -50);
   this.timeout = setTimeout(() => {
    this.top();
   }, 10);
  }
 }
}

const backtotop = new Backtotop();
backtotop.init();

//Smooth Scroll
function smoothScroll(target) {
 const element = document.getElementById(target);
 if (element) {
  window.scrollTo({
   top: element.offsetTop,
   behavior: "smooth",
  });
 }
}

document.addEventListener("DOMContentLoaded", function () {
 const anchors = document.querySelectorAll('a[href^="#"]');
 anchors.forEach(function (anchor) {
  anchor.addEventListener("click", function (event) {
   event.preventDefault();
   const target = anchor.getAttribute("href").substring(1);
   smoothScroll(target);
  });
 });
});

//highlight js

hljs.highlightAll();
