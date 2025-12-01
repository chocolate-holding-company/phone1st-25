// Simplified Related Posts: fetch, render, filter, load-more with count
(function () {
 const POSTS_URL = "/data/posts.json";
 const GRID = document.getElementById("postsGrid");
 const FILTER_BTNS = document.querySelectorAll(".filter-btn");
 const LOAD_MORE_BTN = document.getElementById("loadMoreBtn");

 const BATCH = 6; // how many to show per page
 let all = [];
 let filtered = [];
 let shown = 0;
 let currentFilter = "all";

 if (!GRID || !LOAD_MORE_BTN) return;

 // Fetch and init
 fetch(POSTS_URL)
  .then((r) => r.json())
  .then((json) => {
   all = Array.isArray(json) ? json : json.posts || [];
   // initial render: do not scroll the page
   applyFilter("all", false);
   bindEvents();
  })
  .catch((err) => {
   console.error("Error fetching posts:", err);
   GRID.innerHTML = '<p class="posts-error">Error loading posts.</p>';
  });

 function bindEvents() {
  FILTER_BTNS.forEach((btn) => {
   btn.addEventListener("click", (e) => {
    e.preventDefault();
    FILTER_BTNS.forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    // user-initiated filter change: scroll to first result
    applyFilter(btn.getAttribute("data-filter") || "all", true);
   });
  });

  LOAD_MORE_BTN.addEventListener("click", (e) => {
   e.preventDefault();
   // user requested more items: scroll the first newly appended item into view
   renderNext(true);
  });
 }

 function applyFilter(filter, scroll = false) {
  currentFilter = filter;
  filtered = all.filter((p) =>
   filter === "all" ? true : (p.category || "").toLowerCase() === filter
  );
  shown = 0;
  GRID.innerHTML = "";
  renderNext(scroll);
 }

 function renderCard(post) {
  const article = document.createElement("article");
  article.className = "gallery-card";
  article.setAttribute("data-category", (post.category || "").toLowerCase());
  article.innerHTML = `
      <a href="${post.link}">
        <div class="gallery-card__image">
          <img src="${post.image}" alt="${post.title}" class="gallery-card__img">
        </div>
        <div class="gallery-card__content">
          <div class="gallery-card__meta">
            <span class="gallery-card__category ${post.category}">${post.category}</span>
          </div>
          <h3 class="gallery-card__title ${post.category}">${post.title}</h3>
          <p class="gallery-card__excerpt">${post.description}</p>
        </div>
      </a>`;
  return article;
 }

 function renderNext(scrollIntoView = false) {
  const next = filtered.slice(shown, shown + BATCH);
  if (next.length === 0) return updateLoadMore();

  const frag = document.createDocumentFragment();
  next.forEach((p) => frag.appendChild(renderCard(p)));
  GRID.appendChild(frag);
  const firstNew = GRID.children[shown];
  shown += next.length;

  if (scrollIntoView && firstNew) {
   firstNew.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  updateLoadMore();
 }

 function updateLoadMore() {
  const remaining = Math.max(filtered.length - shown, 0);
  if (remaining > 0) {
   LOAD_MORE_BTN.classList.remove("hidden");
   const toLoad = Math.min(BATCH, remaining);
   const label = `Load ${toLoad} more (${remaining} left)`;
   const span = LOAD_MORE_BTN.querySelector("span");
   if (span) span.textContent = label;
   else LOAD_MORE_BTN.textContent = label;
  } else {
   LOAD_MORE_BTN.classList.add("hidden");
  }
 }
})();
