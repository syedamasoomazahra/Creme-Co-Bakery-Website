/* LEFT DRAWER NAVIGATION — simple open and close controls. */
(function () {
  "use strict";
  var menu = document.getElementById("nav-menu");
  var openButton = document.getElementById("menu-toggle");
  var closeButton = document.getElementById("menu-close");
  var backdrop = document.getElementById("menu-backdrop");
  if (!menu || !openButton) return;

  function openMenu() {
    menu.classList.add("show-menu");
    if (backdrop) backdrop.classList.add("show");
    openButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-is-open");
  }
  function closeMenu() {
    menu.classList.remove("show-menu");
    if (backdrop) backdrop.classList.remove("show");
    openButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-is-open");
  }
  openButton.addEventListener("click", function () {
    if (menu.classList.contains("show-menu")) closeMenu();
    else openMenu();
  });
  if (closeButton) closeButton.addEventListener("click", closeMenu);
  if (backdrop) backdrop.addEventListener("click", closeMenu);
  menu.querySelectorAll(".nav-link").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });
})();
