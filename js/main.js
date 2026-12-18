/**
 * Neon — Corporate Export & Import Website
 * Header & Navigation interactions
 */

(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");

  if (!header) {
    return;
  }

  // Update header scrolled state after scrolling past 40px
  function updateHeaderScrollState() {
    if (window.scrollY > 40) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
  updateHeaderScrollState();

  // Smooth-scroll to top instead of reloading when clicking a link to the current page
  header.addEventListener("click", function (event) {
    const link = event.target.closest("a[href]");
    if (!link || link.hash) {
      return;
    }
    const isCurrent =
      link.getAttribute("aria-current") === "page" ||
      link.pathname === window.location.pathname;
    if (isCurrent) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Mobile navigation drawer controls
  if (navToggle && primaryNav) {
    function setMenuOpen(isOpen) {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      primaryNav.classList.toggle("is-open", isOpen);
      header.classList.toggle("is-menu-open", isOpen);
    }

    navToggle.addEventListener("click", function () {
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    // Close menu when selecting any navigation link
    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    // Close menu when clicking outside the header
    document.addEventListener("click", function (event) {
      if (
        navToggle.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    // Close menu on Escape key and restore focus to toggle button
    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        navToggle.getAttribute("aria-expanded") === "true"
      ) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Reset mobile drawer state when resizing back to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }
})();
