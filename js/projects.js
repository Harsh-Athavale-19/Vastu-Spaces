/* ==========================================================
   VASTU SPACES – projects.js (portfolio page only)
   1) category filter  2) GLightbox gallery
   ========================================================== */

/* 1. Filter buttons show/hide items by data-category */
function initProjectFilter() {
  var buttons = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".gallery-item");
  var count = document.getElementById("projectCount");
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      buttons.forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      var shown = 0;
      items.forEach(function (item) {
        var match = cat === "all" || item.getAttribute("data-category") === cat;
        if (match) shown++;
        item.classList.add("is-fading");
        setTimeout(function () {
          item.classList.toggle("is-hidden", !match);
          // GLightbox ignores hidden items' links only if we re-init, so we do below
          requestAnimationFrame(function () {
            item.classList.remove("is-fading");
          });
        }, 200);
      });
      if (count)
        count.textContent = shown + (shown === 1 ? " project" : " projects");
      setTimeout(initLightbox, 260);
    });
  });
}

/* 2. Lightbox – only links of visible items are included */
var lightbox = null;
function initLightbox() {
  if (typeof GLightbox === "undefined") return;
  if (lightbox) lightbox.destroy();
  var elements = [];
  document
    .querySelectorAll(".gallery-item:not(.is-hidden) a.lightbox-link")
    .forEach(function (a) {
      elements.push({
        href: a.getAttribute("href"),
        type: "image",
        title: a.getAttribute("data-title") || "",
      });
    });
  var links = document.querySelectorAll(
    ".gallery-item:not(.is-hidden) a.lightbox-link",
  );
  lightbox = GLightbox({
    elements: elements,
    touchNavigation: true,
    loop: true,
  });
  links.forEach(function (a, i) {
    a.onclick = function (e) {
      e.preventDefault();
      lightbox.openAt(i);
    };
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initProjectFilter();
  initLightbox();
});
