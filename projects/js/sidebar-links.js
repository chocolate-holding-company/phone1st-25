const insertNavLinks = document.querySelector(".insert-project-links");

//Side Navigation
const sidebarLinks = () => {
 projectLinks.forEach((projectlink) => {
  const urlLink = projectlink.toLowerCase();
  let newLink = urlLink.split(" ").join("-");
  let html = `<li><a href="/projects/${newLink}.html">${projectlink}</a></li>`;
  insertNavLinks.innerHTML += html;
 });
};

sidebarLinks();

const insertActiveLinks = document.querySelectorAll(".menu-wrap a");

const activeLinks = () => {
 projectLinks.forEach((projectlink) => {
  if (projectlink == linkTitle) {
   insertActiveLinks.forEach((activelink) => {
    if (activelink.textContent == projectlink) {
     activelink.classList.add("active");
    }
   });
  }
 });
};

activeLinks();