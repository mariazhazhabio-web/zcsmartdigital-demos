/* "Back to Demos" goes to the site's Portfolio section (/#portfolio).
   When a demo is opened straight from disk (file://) there is no site root, so point at the live site instead. */
(function () {
  if (location.protocol !== "file:") return;
  var links = document.querySelectorAll("a[data-zc-back]");
  for (var i = 0; i < links.length; i++) links[i].href = "https://zcsmartdigital.com/#portfolio";
})();

/* ---------- Back to top button ---------- */
(function () {
  function init() {
    if (document.getElementById("zcToTop") || !document.body) return;
    var css = document.createElement("style");
    css.textContent =
      "#zcToTop{position:fixed;right:20px;bottom:20px;z-index:150;width:52px;height:52px;border-radius:50%;" +
      "display:grid;place-items:center;background:linear-gradient(135deg,#F6C744,#D4A63A);color:#0B1640;" +
      "box-shadow:0 10px 24px rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.35);text-decoration:none;" +
      "opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s,transform .25s}" +
      "#zcToTop.show{opacity:1;transform:none;pointer-events:auto}" +
      "#zcToTop:hover{transform:translateY(-3px)}" +
      "#zcToTop:focus-visible{outline:3px solid #fff;outline-offset:3px}" +
      "@media (max-width:600px){#zcToTop{right:14px;bottom:14px;width:46px;height:46px}}" +
      "@media (prefers-reduced-motion:reduce){#zcToTop{transition:none}}";
    document.head.appendChild(css);
    var b = document.createElement("a");
    b.id = "zcToTop"; b.href = "#"; b.title = "Back to top";
    b.setAttribute("aria-label", "Back to top");
    b.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      setTimeout(function () { if ((window.scrollY || document.documentElement.scrollTop) > 40) { document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, 0); document.documentElement.style.scrollBehavior = ""; } }, 1600);
      var first = document.querySelector("a[href], button"); if (first && first !== b) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (x) {} }, 400);
    });
    document.body.appendChild(b);
    function update() { b.classList.toggle("show", (window.scrollY || document.documentElement.scrollTop) > 400); }
    window.addEventListener("scroll", update, { passive: true }); update();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
