/* =========================================================================
   ZC Smart Digital — SITE SETTINGS
   Edit this one file to update contact details, links, integrations and
   pricing. Leave a value as "" (empty) to hide it from the website.
   ========================================================================= */
window.ZC_CONFIG = {

  /* ---------- Contact details (shown in Contact section and footer) ---------- */
  contact: {
    company: "ZC Smart Digital",
    phone: "+63 997 700 0232",         // primary contact number
    phone2: "+63 898 007 1965",        // secondary contact number
    email: "zcsmartdigital@gmail.com", // primary email (also used as form fallback)
    email2: "info@zcsmartdigital.com", // secondary email
    whatsapp: "",       // digits only with country code, e.g. "639000000000"
    address: "",        // e.g. "Manila, Philippines" (or leave empty for online-only)
    hours: ""           // e.g. "Mon–Fri, 9:00 AM – 6:00 PM (PHT)"
  },

  /* ---------- Social media (icons appear in the footer when filled) ---------- */
  social: {
    facebook: "",       // full URL, e.g. "https://facebook.com/zcsmartdigital"
    instagram: "",
    linkedin: "",
    youtube: "",
    tiktok: ""
  },

  /* ---------- Consultation booking ----------
     Free options: Cal.com (free plan) or Calendly (free plan).
     Paste your public booking link, e.g. "https://cal.com/zcsmartdigital/consultation".
     embed: true shows the calendar inside the "Book a Consultation" section;
     false opens it in a new tab. Empty = buttons scroll to the contact form. */
  booking: {
    url: "",
    embed: false
  },

  /* ---------- Contact form delivery ----------
     Free options:
       Web3Forms  -> endpoint "https://api.web3forms.com/submit", accessKey from web3forms.com
       Formspree  -> endpoint "https://formspree.io/f/XXXXXXX", accessKey ""
     Until an endpoint is set, the form explains it is not yet connected.
     Connected to Web3Forms (free plan). The access key is public by design. */
  form: {
    endpoint: "https://api.web3forms.com/submit",
    accessKey: "0a08d226-4f57-41b5-af71-d63faab54706",
    subject: "New inquiry from zcsmartdigital.com"
  },

  /* ---------- Future integrations ----------
     n8nWebhook: a production webhook URL from your n8n workflow. Every form
     submission is also sent here (use it to push leads into your CRM,
     Google Sheets, email alerts, etc.). */
  integrations: {
    n8nWebhook: "",
    crmWebhook: ""
  },

  /* ---------- Company introduction video ----------
     Plays in the branded pop-up player when visitors click "Watch Intro".
     The video is hosted with the portfolio demos (/demos/intro/).
     A YouTube/Vimeo link also works. Leave empty to show "Coming soon". */
  introVideo: "/demos/intro/media/zc-smart-digital-intro.mp4",
  introPoster: "/demos/intro/media/poster.jpg",   // cover image shown before playback

  /* ---------- Website development pricing ----------
     price: shown large, e.g. "₱15,000" or "$299". Use "Custom quote" if you prefer.
     note:  small line under the price, e.g. "one-time" or "starting price". */
  pricing: [
    {
      name: "Starter",
      description: "A professional online presence for new and small businesses.",
      price: "Custom quote",
      note: "Tailored to your project",
      features: [
        "Up to 5 responsive pages",
        "Mobile-friendly design",
        "Contact form and social links",
        "Basic on-page SEO setup",
        "Domain and hosting setup assistance"
      ],
      featured: false,
      cta: "Get Started"
    },
    {
      name: "Business",
      description: "A complete website built to generate leads and bookings.",
      price: "Custom quote",
      note: "Tailored to your project",
      features: [
        "Up to 10 responsive pages",
        "Custom design to match your brand",
        "Booking or inquiry integration",
        "SEO setup and speed optimisation",
        "Analytics and Google Business setup",
        "Training on updating your site"
      ],
      featured: true,
      badge: "Most Popular",
      cta: "Choose Business"
    },
    {
      name: "Premium",
      description: "Advanced websites with e-commerce, apps or AI automation.",
      price: "Custom quote",
      note: "Tailored to your project",
      features: [
        "Custom pages and features",
        "E-commerce or web app functionality",
        "AI chatbot integration",
        "CRM and n8n workflow automation",
        "Priority support after launch"
      ],
      featured: false,
      cta: "Request a Quote"
    }
  ]
};

/* ---------- Intro video pop-up size ----------
   Keeps the "Watch Intro" player compact on large screens (full screen still works). */
(function () {
  try {
    var s = document.createElement("style");
    s.textContent = "#video-modal .modal-panel{width:min(760px,100%)}" +
      /* Portfolio cards: white card, full thumbnail on top, bold title below */
      "#portfolio .work{background:#fff;border:0;border-radius:22px;box-shadow:0 22px 44px -22px rgba(0,0,0,.75)}" +
      "#portfolio .work .work-shot{border-radius:22px 22px 0 0;overflow:hidden}" +
      "#portfolio .work img{height:auto;aspect-ratio:16/10;object-fit:cover}" +
      "#portfolio .work-body{padding:1.35rem 1.5rem 1.6rem}" +
      "#portfolio .work-body h3{color:#0b1640;font-family:Poppins,\"Segoe UI\",sans-serif;font-weight:800;font-size:1.3rem;line-height:1.2;letter-spacing:-.01em;margin:.55rem 0 .5rem}" +
      "#portfolio .work-body p{color:#4a5368;font-size:.98rem;line-height:1.55}" +
      "#portfolio .work .tag{color:#1d4ed8;border-color:rgba(29,78,216,.35);background:#eef3ff}";
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();

/* ---------- Portfolio thumbnails: always load the current version ---------- */
(function () {
  var V = "2026-11-28";
  function bump() {
    try {
      var imgs = document.querySelectorAll('#portfolio img[src*="/demos/_cards/"]');
      for (var i = 0; i < imgs.length; i++) {
        var src = imgs[i].getAttribute("src").split("?")[0];
        imgs[i].setAttribute("src", src + "?v=" + V);
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bump); else bump();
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

/* ---------- Home link: scroll to the very top (the header is sticky, so "#top" alone doesn't move) ---------- */
(function () {
  function goTop() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    setTimeout(function () { if ((window.scrollY || document.documentElement.scrollTop) > 40) { document.documentElement.style.scrollBehavior = "auto"; window.scrollTo(0, 0); document.documentElement.style.scrollBehavior = ""; } }, 1600);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#top"], a[href="#home"]');
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    try { history.replaceState(null, "", location.pathname + location.search); } catch (x) {}
    goTop();
    setTimeout(function () {
      if (document.body.classList.contains("nav-open")) { var t = document.querySelector(".nav-toggle"); if (t) t.click(); }
    }, 0);
  });
  if (/^#(top|home)$/.test(location.hash)) window.addEventListener("load", function () { window.scrollTo(0, 0); });
})();

/* ---------- Rename "Online Courses & Digital Training" to "Online Courses" on every page ---------- */
(function () {
  var FROM = /Online Courses\s*&\s*Digital Training/g, TO = "Online Courses";
  function fix() {
    if (FROM.test(document.title)) document.title = document.title.replace(FROM, TO);
    FROM.lastIndex = 0;
    document.querySelectorAll('meta[content*="Digital Training"]').forEach(function (m) { m.setAttribute("content", m.getAttribute("content").replace(FROM, TO)); });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) if (n.nodeValue.indexOf("Digital Training") > -1) list.push(n);
    list.forEach(function (t) { t.nodeValue = t.nodeValue.replace(FROM, TO); });
    var CONF = /\s*how to use AI and digital tools with confidence,?/g;
    var w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n2, list2 = [];
    var w3 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n3;
    while ((n3 = w3.nextNode())) if (n3.nodeValue.indexOf("with confidence") > -1 || /one-to-one/i.test(n3.nodeValue)) list2.push(n3);
    list2.forEach(function (t) { t.nodeValue = t.nodeValue.replace(CONF, "").replace(/one-to-one/g, "one-on-one").replace(/One-to-one/g, "One-on-one"); });
    document.querySelectorAll('meta[content*="with confidence"]').forEach(function (m) { m.setAttribute("content", m.getAttribute("content").replace(CONF, "")); });
    document.querySelectorAll(".svc-title").forEach(function (s) {
      if (/Online Courses/.test(s.textContent) && /Digital/.test(s.textContent) && /Training/.test(s.textContent)) s.innerHTML = "Online<br>Courses";
    });
    document.querySelectorAll('option[value*="Digital Training"], [aria-label*="Digital Training"]').forEach(function (el) {
      if (el.value) el.value = el.value.replace(FROM, TO);
      if (el.getAttribute("aria-label")) el.setAttribute("aria-label", el.getAttribute("aria-label").replace(FROM, TO));
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fix); else fix();
})();

/* ---------- Exam Reviewers section on the Online Courses page (coming soon) ---------- */
(function () {
  if (!/\/services\/online-courses-digital-training(\.html)?\/?$/.test(location.pathname)) return;
  function build() {
    if (document.getElementById("reviewers")) return;
    var css = ""
      + ".rv-tabs{display:inline-flex;gap:6px;padding:6px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(246,199,68,.35);margin-top:22px}"
      + ".rv-tabs a{padding:8px 18px;border-radius:999px;font-weight:600;color:#e8eefc;font-size:.95rem}"
      + ".rv-tabs a:hover{color:#fff1a6}.rv-tabs a.on{background:linear-gradient(180deg,#fff3b4 0%,#fbd650 32%,#eeb02e 68%,#c98a1c 100%);color:#04102b}"
      + ".rv-head{text-align:center;max-width:760px;margin:0 auto 34px}"
      + ".rv-eyebrow{display:block;color:#f6c744;font-weight:700;letter-spacing:.16em;text-transform:uppercase;font-size:.82rem}"
      + ".rv-head p{color:#a9b8d8;margin:10px auto 0}"
      + ".rv-filters{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 0 28px}"
      + ".rv-filters button{font:inherit;cursor:pointer;padding:7px 16px;border-radius:999px;border:1px solid rgba(140,200,255,.35);background:transparent;color:#cfe3ff;font-size:.9rem;font-weight:500}"
      + ".rv-filters button[aria-pressed=true]{border-color:#f6c744;color:#04102b;background:#f6c744;font-weight:700}"
      + ".rv-filters button:focus-visible,.rv-btn:focus-visible,.rv-tabs a:focus-visible{outline:3px solid #fff1a6;outline-offset:2px}"
      + ".rv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}"
      + ".rv-card{position:relative;display:flex;flex-direction:column;border-radius:22px;overflow:hidden;background:linear-gradient(180deg,rgba(16,40,98,.92) 0%,rgba(6,18,50,.96) 100%);border:1px solid rgba(246,199,68,.28);box-shadow:0 24px 44px -26px rgba(0,0,0,.8)}"
      + ".rv-card[hidden]{display:none}"
      + ".rv-cover{position:relative;min-height:150px;padding:18px 20px;display:flex;flex-direction:column;justify-content:flex-end;color:#fff;background:var(--g)}"
      + ".rv-cover::after{content:'';position:absolute;right:-30px;top:-30px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.12)}"
      + ".rv-cover small{font-weight:700;letter-spacing:.14em;font-size:.72rem;opacity:.92}"
      + ".rv-cover h3{font-size:1.45rem;line-height:1.15;margin:2px 0 0;color:#fff}"
      + ".rv-badge{position:absolute;top:14px;right:14px;z-index:1;background:#04102b;color:#f6c744;font-size:.72rem;font-weight:700;padding:4px 10px;border-radius:999px}"
      + ".rv-body{padding:20px 22px 22px;display:flex;flex-direction:column;gap:12px;flex:1}"
      + ".rv-body ul{margin:0;padding-left:18px;color:#c9d6f2;font-size:.92rem}.rv-body li{margin:2px 0}"
      + ".rv-foot{margin-top:auto;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}"
      + ".rv-soon{font-weight:700;color:#fff}"
      + ".rv-btn{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;min-height:42px;padding:0 18px;border-radius:999px;font-weight:700;font-size:.9rem;background:linear-gradient(180deg,#fff3b4 0%,#fbd650 32%,#eeb02e 68%,#c98a1c 100%);color:#04102b}"
      + ".rv-btn:hover{color:#04102b;filter:brightness(1.05)}"
      + ".rv-steps{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:40px}"
      + ".rv-step{padding:18px;border-radius:18px;background:rgba(255,255,255,.04);border:1px solid rgba(140,200,255,.18)}"
      + ".rv-step i{font-style:normal;display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#f6c744;color:#04102b;font-weight:800;margin-bottom:8px}"
      + ".rv-step b{display:block;color:#fff}.rv-step p{margin:4px 0 0;color:#a9b8d8;font-size:.9rem}"
      + "@media (max-width:980px){.rv-grid{grid-template-columns:1fr 1fr}.rv-steps{grid-template-columns:1fr 1fr}}"
      + "@media (max-width:620px){.rv-grid,.rv-steps{grid-template-columns:1fr}.rv-tabs{display:flex}.rv-tabs a{flex:1;text-align:center;padding:8px 10px}.rv-foot .rv-btn{width:100%}}";
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    var acts = document.querySelector(".page-hero .hero-actions");
    if (acts) {
      var tabs = document.createElement("nav"); tabs.className = "rv-tabs"; tabs.setAttribute("aria-label", "Courses sections");
      tabs.innerHTML = '<a class="on" href="#offer">Online Courses</a><a href="#reviewers">Exam Reviewers</a>';
      acts.parentNode.insertBefore(tabs, acts.nextSibling);
      var first = document.querySelector("main .section"); if (first && !first.id) first.id = "offer";
    }

    function card(cat, g, eb, title, items) {
      return '<article class="rv-card" data-cat="' + cat + '"><div class="rv-cover" style="--g:' + g + '"><span class="rv-badge">Coming soon</span><small>' + eb + '</small><h3>' + title + '</h3></div>'
        + '<div class="rv-body"><ul>' + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + '</ul>'
        + '<div class="rv-foot"><span class="rv-soon">Coming soon</span><a class="rv-btn" href="/#contact" data-rv="' + title + '">Ask about this reviewer</a></div></div></article>';
    }
    var sec = document.createElement("section"); sec.className = "section"; sec.id = "reviewers";
    sec.innerHTML = '<div class="container"><div class="rv-head"><span class="rv-eyebrow">Exam Reviewers</span><h2 class="section-title">Pass your exam with focused reviewers</h2>'
      + '<p>Study guides, practice questions with answer keys and mock exams are on the way. Message us to be told first when each reviewer is released.</p></div>'
      + '<div class="rv-filters" role="group" aria-label="Filter reviewers"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="cse" aria-pressed="false">Civil Service</button><button type="button" data-f="let" aria-pressed="false">LET</button></div>'
      + '<div class="rv-grid">'
      + card("cse", "linear-gradient(135deg,#1e7bff,#0c2457)", "CIVIL SERVICE EXAM", "Professional Level Reviewer", ["Verbal and numerical ability", "Analytical ability and general information", "Timed mock exams with answer keys"])
      + card("cse", "linear-gradient(135deg,#22c1b0,#0b5f63)", "CIVIL SERVICE EXAM", "Sub-Professional Reviewer", ["Clerical operations", "Verbal and numerical ability", "Mock exam with answer key"])
      + card("let", "linear-gradient(135deg,#eab232,#8a4b00)", "LICENSURE EXAM FOR TEACHERS", "LET Gen Ed + Prof Ed Reviewer", ["General Education", "Professional Education", "Practice questions with explanations"])
      + '</div>'
      + '<div class="rv-steps"><div class="rv-step"><i>1</i><b>Choose a reviewer</b><p>Pick the exam you are preparing for.</p></div><div class="rv-step"><i>2</i><b>Message us</b><p>Tap “Ask about this reviewer” to reach us.</p></div><div class="rv-step"><i>3</i><b>Get notified</b><p>We will tell you as soon as it is released.</p></div><div class="rv-step"><i>4</i><b>Review &amp; pass</b><p>Study at your own pace.</p></div></div>'
      + '</div>';
    var proc = document.querySelector(".section-process") || document.querySelector("#inquire");
    if (proc) proc.parentNode.insertBefore(sec, proc); else (document.querySelector("main") || document.body).appendChild(sec);

    sec.querySelector(".rv-filters").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      sec.querySelectorAll(".rv-filters button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      sec.querySelectorAll(".rv-card").forEach(function (c) { c.hidden = !(b.dataset.f === "all" || c.dataset.cat === b.dataset.f); });
    });
    sec.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-rv]"); if (!a) return;
      try { sessionStorage.setItem("zcReviewerInterest", a.getAttribute("data-rv")); } catch (x) {}
    });
    if (tabs) tabs.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a) return;
      tabs.querySelectorAll("a").forEach(function (x) { x.classList.toggle("on", x === a); });
    });
    if (location.hash === "#reviewers") setTimeout(function () { sec.scrollIntoView(); }, 50);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();

/* Pre-fill the contact form when someone arrives from "Ask about this reviewer" */
(function () {
  var r; try { r = sessionStorage.getItem("zcReviewerInterest"); } catch (x) {}
  if (!r) return;
  function fill() {
    var f = document.querySelector("#contact form"); if (!f) return;
    var sel = f.querySelector("select"); if (sel) for (var i = 0; i < sel.options.length; i++) if (/Online Courses/.test(sel.options[i].text)) { sel.selectedIndex = i; break; }
    var ta = f.querySelector("textarea"); if (ta && !ta.value) ta.value = "Hi! Please let me know when the " + r + " is available.";
    try { sessionStorage.removeItem("zcReviewerInterest"); } catch (x) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill); else fill();
})();
