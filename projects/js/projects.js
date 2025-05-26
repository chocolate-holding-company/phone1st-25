const insertIndexLinks = document.querySelector('.index-wrap')

 projectLinks.forEach((projectlink) => {
  const urlLink = projectlink.toLowerCase();
  let newLink = urlLink.split(" ").join("-");
  let html = `<div class="index-content"><h2><a href="/projects/${newLink}.html">${projectlink}</a></h2>`;
  insertIndexLinks.innerHTML += html;
})