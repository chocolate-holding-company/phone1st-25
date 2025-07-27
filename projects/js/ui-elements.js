//dropdown
class Dropdown {
  constructor(container) {
    this.container = container;
    this.trigger = container.querySelector(".trigger");
    this.content = container.querySelector(".content");
  }

  init() {
    this.trigger.addEventListener("click", () => {
      this.trigger.classList.toggle("dropdown-active");
      this.content.classList.toggle("dropdown-active");
    });
  }
}

// create dropdowns
const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach((dropdown) => {
  const instance = new Dropdown(dropdown);
  instance.init();
});

//Tabs
class Tabs {
  constructor(container) {
    this.container = container;
    this.tabs = container.querySelectorAll(".trigger");
  }
  init() {
    this.tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        if (e.target.tagName === "LI") {
          this.toggleTabs(e);
          this.toggleContent(e);
        }
      });
    });
  }
  toggleTabs(e) {
    // remove current active classes
    this.tabs.forEach((tab) => tab.classList.remove("tab-active"));
    // add new active class
    e.target.classList.add("tab-active");
  }
  toggleContent(e) {
    // remove current active classes
    this.container.querySelectorAll(".content").forEach((item) => {
      item.classList.remove("tab-active");
    });
    // add new active class
    const selector = e.target.getAttribute("data-target");
    const content = this.container.querySelector(selector);
    content.classList.add("tab-active");
  }
}

// create tabs
const tabs = new Tabs(document.querySelector(".tabs"));
tabs.init();

//tooltip

class Tooltip {
  constructor(element) {
    this.element = element;
    this.message = element.getAttribute("data-message");
  }
  init() {
    const tip = document.createElement("div");
    tip.classList.add("tip");
    tip.textContent = this.message;
    this.element.appendChild(tip);

    this.element.addEventListener("mouseenter", () => {
      tip.classList.add("active");
    });
    this.element.addEventListener("mouseleave", () => {
      tip.classList.remove("active");
    });
  }
}

// create tooltip
const tooltip = new Tooltip(document.querySelector(".tooltip"));
tooltip.init();

//snackbar
class Snackbar {
  constructor() {
    this.snackbar = document.createElement("div");
  }
  init() {
    this.snackbar.classList.add("snackbar");
    document.querySelector("body").appendChild(this.snackbar);
  }
  show(message) {
    this.snackbar.textContent = message;
    this.snackbar.classList.add("active");
    setTimeout(() => {
      this.snackbar.classList.remove("active");
      this.snackbar.textContent = "";
    }, 4000);
  }
}

// create snackbar
const snackbar = new Snackbar();
snackbar.init();

const button = document.querySelector("#snack");
button.addEventListener("click", () => {
  snackbar.show("you clicked me :)");
});

//signup form
const form = document.querySelector(".signup-form");
const feedback = document.querySelector(".feedback-form");
const usernamePattern = /^[a-zA-Z]{6,12}$/;
//contains only letters & be between 6 & 12 characters
const refresh = document.querySelector(".refresh")

// validation
form.addEventListener("submit", (e) => {
  //prevent default action - refresh page
  e.preventDefault();

  //dot notation
  const username = form.username.value;

  if (usernamePattern.test(username)) {
    feedback.textContent = "that username is valid!";
    feedback.classList.add("successtext");
  } else {
    feedback.textContent =
      "username must contain only letters & be between 6 & 12 characters";
  }
});

// live feedback
form.username.addEventListener("keyup", (e) => {
  if (usernamePattern.test(e.target.value)) {
    form.username.setAttribute("class", "success");
  } else {
    form.username.setAttribute("class", "error");
  }
});

refresh.addEventListener("click", () => {
  form.reset()
  feedback.textContent = ""
  feedback.classList.remove("successtext")
  form.username.classList.remove("success")
  form.username.classList.remove("error")
})

//modal
const submit = document.querySelector(".ui-modal");
const popup = document.querySelector(".popup-wrapper");
const close = document.querySelector(".popup-close");

submit.addEventListener("click", () => {
  popup.style.display = "block";
});

close.addEventListener("click", () => {
  popup.style.display = "none";
});

popup.addEventListener("click", (e) => {
  if (e.target.className === "popup-wrapper") {
    popup.style.display = "none";
  }
});
