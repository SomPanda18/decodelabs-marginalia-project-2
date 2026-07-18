(() => {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  function closeNav() {
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function toggleNav() {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  navToggle.addEventListener("click", toggleNav);

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  // Close the mobile nav if the viewport grows past the tablet breakpoint
  const tabletQuery = window.matchMedia("(min-width: 768px)");
  tabletQuery.addEventListener("change", (e) => {
    if (e.matches) closeNav();
  });

  /* ---------- Genre filtering ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const bookCards = document.querySelectorAll(".book-card");
  const emptyState = document.getElementById("emptyState");

  function applyFilter(genre) {
    let visibleCount = 0;

    bookCards.forEach((card) => {
      const matches = genre === "all" || card.dataset.genre === genre;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    emptyState.hidden = visibleCount !== 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-pressed", "false");
      });
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");
      applyFilter(button.dataset.genre);
    });
  });

  /* ---------- Save / reading list state ---------- */
  const saveButtons = document.querySelectorAll(".save-btn");
  const savedCountEl = document.getElementById("savedCount");
  let savedCount = 0;

  saveButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isSaved = button.getAttribute("aria-pressed") === "true";
      const nowSaved = !isSaved;

      button.setAttribute("aria-pressed", String(nowSaved));
      button.querySelector(".save-icon").textContent = nowSaved ? "♥" : "♡";
      button.lastChild.textContent = nowSaved ? " Saved" : " Save";

      savedCount += nowSaved ? 1 : -1;
      savedCountEl.textContent = String(savedCount);
    });
  });
})();
