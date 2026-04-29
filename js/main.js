const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const dropdowns = document.querySelectorAll(".nav-dropdown");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("open", !expanded);
  });
}

dropdowns.forEach((dropdown) => {
  const button = dropdown.querySelector(".dropdown-toggle");

  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";

    dropdowns.forEach((item) => {
      item.classList.remove("open");
      const itemButton = item.querySelector(".dropdown-toggle");
      if (itemButton) {
        itemButton.setAttribute("aria-expanded", "false");
      }
    });

    dropdown.classList.toggle("open", !expanded);
    button.setAttribute("aria-expanded", String(!expanded));
  });
});

document.addEventListener("click", (event) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove("open");
      const button = dropdown.querySelector(".dropdown-toggle");
      if (button) {
        button.setAttribute("aria-expanded", "false");
      }
    }
  });
});
