const bottomLinks = document.querySelector(".related-wrap");

const relatedLinks = (() => {
   projectLinks.forEach((projectlink) => {
      const docTitle = linkTitle;
  if (projectlink !== docTitle) {
    const urlLink = projectlink.toLowerCase();
    let newLink = urlLink.split(" ").join("-");
    let html = `<div class="related-post">
    <h3><a href="/projects/${newLink}.html">${projectlink}</a></h3>
    </div>`;
    bottomLinks.innerHTML += html;
  } else {

   console.log('no related Posts')
  }
})
})

relatedLinks()