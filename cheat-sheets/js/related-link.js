const bottomLinks = document.querySelector(".related-wrap");

const relatedLinks = () => {
 // Clear existing content
 bottomLinks.innerHTML = "";

 // Get current post's category
 const currentCategory = cat;

 // Filter and display related posts
 const filteredLinks = cheatLinks.filter(
  (cheatlink) =>
   cheatlink.title !== linkTitle && cheatlink.cat === currentCategory
 );

 if (filteredLinks.length > 0) {
  filteredLinks.forEach((cheatlink) => {
   const urlLink = cheatlink.title.toLowerCase();
   let newLink = urlLink.split(" ").join("-");
   let html = `<div class="related-post">
        <h3><a href="/cheat-sheets/${newLink}.html">${cheatlink.title}</a></h3>
      </div>`;
   bottomLinks.innerHTML += html;
  });
 } else {
  bottomLinks.innerHTML = "<p>No related posts in this category</p>";
 }
};

relatedLinks();

const color = document.querySelector(".header-cat");
const colorLink = document.querySelectorAll(".related-post h3 a");

const color_cat = () => {
 if (cat === "utilities") {
  color.style.background = "linear-gradient(135deg, #7c3aed, #a855f7)";
  color.innerText = "Utilities";

  colorLink.forEach((tlink) => {
   tlink.style.color = "#a855f7";
  });
 } else {
  color.style.background = "linear-gradient(135deg, #10b981, #059669)";
  color.innerText = "Code";
  colorLink.forEach((tlink) => {
   tlink.style.color = " #059669";
  });
 }
};

color_cat();

//highlight js
hljs.highlightAll();
