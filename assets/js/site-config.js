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
