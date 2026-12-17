/* Tejaswini Puri — portfolio interactions */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  /* Header: elevate on scroll */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open, returnFocus) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    if (open) { var first = menu.querySelector("a"); if (first) first.focus(); }
    else if (returnFocus) toggle.focus();
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") setMenu(false, true); });
    document.addEventListener("click", function (e) {
      if (toggle.getAttribute("aria-expanded") === "true" && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
    });
    window.matchMedia("(min-width: 768px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }

  /* Brand returns to top */
  var brand = document.querySelector(".brand[data-scroll-top]");
  if (brand) brand.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    var main = document.getElementById("main"); if (main) main.focus({ preventScroll: true });
  });

  /* Active nav link for current section */
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sections = links.map(function (l) { return document.getElementById(l.getAttribute("data-nav")); }).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var current = null;
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) current = en.target.id; else if (current === en.target.id && en.boundingClientRect.top > 0) current = null; });
      links.forEach(function (l) {
        if (l.getAttribute("data-nav") === current) l.setAttribute("aria-current", "true");
        else l.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { so.observe(s); });
  }

  /* Section reveal */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); ro.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }


  /* Case study gallery: arrows + thumbnails swap the main screen */
  document.querySelectorAll("[data-gallery]").forEach(function (g) {
    var main = g.querySelector("[data-gallery-main]");
    var data = g.querySelector("[data-gallery-slides]");
    var status = g.querySelector("[data-gallery-status]");
    var thumbs = Array.prototype.slice.call(g.querySelectorAll("[data-slide]"));
    var slides; try { slides = JSON.parse(data.textContent); } catch (e) { return; }
    var i = 0, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    slides.forEach(function (s) { var im = new Image(); im.src = s[0]; }); /* preload */
    function show(n) {
      i = (n + slides.length) % slides.length;
      var s = slides[i];
      thumbs.forEach(function (t) { t.setAttribute("aria-pressed", String(+t.getAttribute("data-slide") === i)); });
      if (status) status.textContent = s[2] + " screen, " + (i + 1) + " of " + slides.length;
      if (reduce) { main.src = s[0]; main.alt = s[1]; return; }
      main.classList.add("is-fading");
      setTimeout(function () { main.src = s[0]; main.alt = s[1]; main.classList.remove("is-fading"); }, 180);
    }
    var prev = g.querySelector("[data-gallery-prev]"), next = g.querySelector("[data-gallery-next]");
    if (prev) prev.addEventListener("click", function () { show(i - 1); });
    if (next) next.addEventListener("click", function () { show(i + 1); });
    thumbs.forEach(function (t) { t.addEventListener("click", function () { show(+t.getAttribute("data-slide")); }); });
  });

  /* Footer year */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
