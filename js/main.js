/* ==========================================================
   VASTU SPACES – main.js
   Small, separate functions. Each one is started at the bottom.
   ========================================================== */

/* 1. Sticky header – adds .is-scrolled after the page moves a little */
function initStickyHeader() {
  var header = document.querySelector(".site-header");
  if (!header) return;
  function update() {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* 2. Mobile off-canvas sidebar
   - hamburger opens it (slides in from the right)
   - X button, overlay click, Escape key or any link closes it
   - body gets .nav-open so the page behind cannot scroll
   - Tab key is kept inside the sidebar while it is open (focus trap) */
function initMobileNav() {
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mobileNav");
  var overlay = document.getElementById("navOverlay");
  var closeBtn = document.getElementById("navClose");
  if (!toggle || !nav || !overlay) return;

  function openNav() {
    nav.classList.add("is-open");
    overlay.classList.add("is-open");
    document.body.classList.add("nav-open");
    nav.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    closeBtn.focus();
  }
  function closeNav(returnFocus) {
    if (!nav.classList.contains("is-open")) return;
    nav.classList.remove("is-open");
    overlay.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    nav.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener("click", openNav);
  closeBtn.addEventListener("click", function () {
    closeNav(true);
  });
  overlay.addEventListener("click", function () {
    closeNav(true);
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      closeNav(false);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (!nav.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      closeNav(true);
      return;
    }
    if (e.key === "Tab") {
      // keep focus inside the sidebar
      var items = nav.querySelectorAll("a[href], button");
      var first = items[0],
        last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // if the window is resized to desktop width, close the sidebar
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 992) closeNav(false);
  });

  // collapsible Services submenu inside the sidebar
  var subToggle = nav.querySelector(".sub-toggle");
  var subWrap = nav.querySelector(".sub-wrap");
  if (subToggle && subWrap) {
    subToggle.addEventListener("click", function () {
      var open = subToggle.getAttribute("aria-expanded") === "true";
      subToggle.setAttribute("aria-expanded", String(!open));
      subWrap.classList.toggle("is-open", !open);
    });
  }
}

/* 3. Desktop Services dropdown – hover/focus handled in CSS; click is for touch + keyboard */
function initDesktopDropdown() {
  var drop = document.querySelector(".has-drop");
  if (!drop) return;
  var btn = drop.querySelector(".drop-toggle");
  btn.addEventListener("click", function () {
    var open = drop.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function (e) {
    if (!drop.contains(e.target)) {
      drop.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      drop.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });
}

/* 4. AOS scroll animations (left/right effects become fade-up on small screens
      so they can never push the page sideways) */
function initAOS() {
  if (typeof AOS === "undefined") return;
  var small = window.innerWidth < 992;
  if (small) {
    document
      .querySelectorAll('[data-aos="fade-left"],[data-aos="fade-right"]')
      .forEach(function (el) {
        el.setAttribute("data-aos", "fade-up");
      });
  }
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 60,
    disable: reduce,
  });
}

/* 5. Hero slider + testimonial slider (Swiper) */
function initSliders() {
  if (typeof Swiper === "undefined") return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.querySelector(".hero-slider")) {
    new Swiper(".hero-slider", {
      effect: "fade",
      loop: true,
      speed: 1400,
      autoplay: reduce ? false : { delay: 5500, disableOnInteraction: false },
      pagination: { el: ".hero-pagination", clickable: true },
    });
  }
  if (document.querySelector(".swiper-testi")) {
    new Swiper(".swiper-testi", {
      slidesPerView: 1,
      spaceBetween: 20,
      autoHeight: false,
      pagination: { el: ".testi-pagination", clickable: true },
      autoplay: reduce ? false : { delay: 6500, disableOnInteraction: true },
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 24 },
        1200: { slidesPerView: 3, spaceBetween: 28 },
      },
    });
  }
}

/* 6. Animated counters – only for verified company figures (50+ years, 25 years) */
function initCounters() {
  var els = document.querySelectorAll("[data-count]");
  if (!els.length) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function run(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reduce) {
      el.textContent = target;
      return;
    }
    var start = null,
      dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) {
      el.textContent = el.getAttribute("data-count");
    });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          run(en.target);
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  els.forEach(function (el) {
    io.observe(el);
  });
}

/* 7. Timeline – steps light up as they scroll into view, line fills */
function initTimeline() {
  document.querySelectorAll(".timeline").forEach(function (tl) {
    var items = tl.querySelectorAll(".tl-item");
    var fill = tl.querySelector(".timeline-fill");
    function update() {
      var mid = window.innerHeight * 0.6;
      var tlTop = tl.getBoundingClientRect().top;
      items.forEach(function (it) {
        it.classList.toggle("is-active", it.getBoundingClientRect().top < mid);
      });
      if (fill)
        fill.style.height =
          Math.max(0, Math.min(tl.offsetHeight, mid - tlTop)) + "px";
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  });
}

/* 8. Back-to-top button */
function initBackToTop() {
  var btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener(
    "scroll",
    function () {
      btn.classList.toggle("show", window.scrollY > 600);
    },
    { passive: true },
  );
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* 9. Image fallback – if a stock photo cannot load, show the local placeholder.
      (Replace the photos in the HTML later; this only prevents broken-image icons.) */
function initImageFallback() {
  document.addEventListener(
    "error",
    function (e) {
      var img = e.target;
      if (img.tagName === "IMG" && !img.dataset.fallback) {
        img.dataset.fallback = "1";
        img.removeAttribute("srcset");
        img.src = "images/placeholder.svg";
      }
    },
    true,
  );
}

/* 10. Enquiry form – front-end validation ONLY (no backend yet) */
function initContactForm() {
  var form = document.getElementById("enquiryForm");
  if (!form) return;
  var alertBox = document.getElementById("formAlert");

  function setError(field, msg) {
    var fb = field.parentElement.querySelector(".invalid-feedback");
    field.classList.toggle("is-invalid", !!msg);
    if (fb) fb.textContent = msg || "";
    field.setAttribute("aria-invalid", msg ? "true" : "false");
  }
  function check(field) {
    var v = field.value.trim(),
      msg = "";
    if (field.required && !v) msg = "This field is required.";
    else if (field.name === "phone" && v && !/^[+()\d\s-]{10,15}$/.test(v))
      msg = "Enter a valid phone number (10–15 digits).";
    else if (
      field.type === "email" &&
      v &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    )
      msg = "Enter a valid email address.";
    setError(field, msg);
    return !msg;
  }
  form.querySelectorAll("input, select, textarea").forEach(function (f) {
    f.addEventListener("blur", function () {
      check(f);
    });
    f.addEventListener("input", function () {
      if (f.classList.contains("is-invalid")) check(f);
    });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true,
      firstBad = null;
    form.querySelectorAll("input, select, textarea").forEach(function (f) {
      if (!check(f)) {
        ok = false;
        if (!firstBad) firstBad = f;
      }
    });
    alertBox.className = "form-alert show " + (ok ? "ok" : "err");
    if (ok) {
      alertBox.textContent =
        "Your details look complete. Note: this is a front-end preview and the form is not connected to email yet, so nothing has been sent. Please call or WhatsApp us to reach the team.";
      form.reset();
    } else {
      alertBox.textContent =
        "Please correct the highlighted fields and try again.";
      firstBad.focus();
    }
  });
}

/* Start everything */
document.addEventListener("DOMContentLoaded", function () {
  initImageFallback();
  initStickyHeader();
  initMobileNav();
  initDesktopDropdown();
  initAOS();
  initSliders();
  initCounters();
  initTimeline();
  initBackToTop();
  initContactForm();
});
