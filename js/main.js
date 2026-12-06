(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (!header || !toggle || !nav) {
    return;
  }

  // Only hide mobile nav after JS confirms it can control it
  document.documentElement.classList.add("js-enabled");

  var desktopQuery = window.matchMedia("(min-width: 768px)");

  function setMenuOpen(isOpen) {
    toggle.setAttribute("aria-expanded", String(isOpen));
    nav.hidden = !isOpen && !desktopQuery.matches;
  }

  function syncForViewport() {
    if (desktopQuery.matches) {
      toggle.setAttribute("aria-expanded", "false");
      nav.hidden = false;
    } else {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      nav.hidden = !expanded;
    }
  }

  toggle.addEventListener("click", function () {
    var nextOpen = toggle.getAttribute("aria-expanded") !== "true";
    setMenuOpen(nextOpen);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !desktopQuery.matches && toggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!desktopQuery.matches && toggle.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  if (typeof desktopQuery.addEventListener === "function") {
    desktopQuery.addEventListener("change", syncForViewport);
  } else if (typeof desktopQuery.addListener === "function") {
    desktopQuery.addListener(syncForViewport);
  }

  syncForViewport();
})();
