const insertIndexLinks = document.querySelector(".index-wrap");
const filterButtons = document.querySelectorAll(".filter-btn");

// Function to display links
function displayLinks(category = "all") {
 insertIndexLinks.innerHTML = ""; // Clear current content

 cheatLinks.forEach((cheatlink) => {
  if (category === "all" || cheatlink.cat === category) {
   const urlLink = cheatlink.title.toLowerCase();
   let newLink = urlLink.split(" ").join("-");
   let html = `<div class="index-content" data-category="${cheatlink.cat}">
                <h2><a href="/cheat-sheets/${newLink}.html" class="${cheatlink.cat}">${cheatlink.title}</a></h2>
                <span class="${cheatlink.cat}">${cheatlink.cat}</span>
            </div>`;
   insertIndexLinks.innerHTML += html;
  }
 });
}

// Add click events to filter buttons
filterButtons.forEach((button) => {
 button.addEventListener("click", () => {
  // Remove active class from all buttons
  filterButtons.forEach((btn) => btn.classList.remove("active"));
  // Add active class to clicked button
  button.classList.add("active");
  // Filter content
  const filterValue = button.getAttribute("data-filter");
  displayLinks(filterValue);
 });
});

// Initial display
displayLinks();
