(function () {
  "use strict";

  var revealElements = document.querySelectorAll(".section, .work-card, .impact-card, .publication-card, .timeline-item, .contact-panel");
  var filterButtons = document.querySelectorAll(".filter-chip");
  var publicationCards = document.querySelectorAll(".publication-card");
  var status = document.getElementById("publication-status");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    revealElements.forEach(function (element) {
      element.classList.add("reveal");
      observer.observe(element);
    });
  }

  function setActiveButton(button) {
    filterButtons.forEach(function (item) {
      var isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      var visibleCount = 0;

      setActiveButton(button);

      publicationCards.forEach(function (card) {
        var category = card.getAttribute("data-category") || "";
        var shouldShow = filter === "all" || category.indexOf(filter) !== -1;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount++;
      });

      if (status) {
        status.textContent = "Showing " + visibleCount + " publication" + (visibleCount === 1 ? "" : "s");
      }
    });
  });

  filterButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", button.classList.contains("is-active") ? "true" : "false");
  });
})();
