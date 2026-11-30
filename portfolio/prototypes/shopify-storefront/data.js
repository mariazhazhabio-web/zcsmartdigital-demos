/* Lumen & Loam — fictional brand. Sample catalogue for the storefront preview (no real products or prices). */
window.LL = {
  currency: "USD",
  freeShipping: 60,
  collections: [
    { handle: "all", title: "Shop all", blurb: "Small-batch body care made with island botanicals." },
    { handle: "bath-body", title: "Bath & Body", blurb: "Everyday rituals for skin that feels looked after." },
    { handle: "home-scents", title: "Home Scents", blurb: "Candles and mists that make a room feel like a holiday." },
    { handle: "gift-sets", title: "Gift Sets", blurb: "Ready-to-give sets, wrapped and boxed." }
  ],
  products: [
    { handle: "calamansi-body-wash", title: "Calamansi Brightening Body Wash", type: "Body Wash", collection: "bath-body", shape: "bottle", hue: "#E7B93E", accent: "#2F3B2A",
      tagline: "A zesty, low-foam wash with calamansi and aloe.", scents: ["Calamansi", "Unscented"],
      variants: [{ size: "250 ml", price: 18 }, { size: "500 ml", price: 28, compare: 32 }], badge: "Best seller", stock: 42 },
    { handle: "sampaguita-hand-cream", title: "Sampaguita Hand Cream", type: "Hand Care", collection: "bath-body", shape: "tube", hue: "#F3EDE2", accent: "#7A8B5E",
      tagline: "Fast-absorbing shea and jasmine-sampaguita cream.", scents: ["Sampaguita", "Unscented"],
      variants: [{ size: "50 ml", price: 14 }, { size: "100 ml", price: 22 }], stock: 18 },
    { handle: "virgin-coconut-body-oil", title: "Virgin Coconut Body Oil", type: "Body Oil", collection: "bath-body", shape: "dropper", hue: "#D9C29A", accent: "#6B4A2B",
      tagline: "Cold-pressed coconut oil with a touch of ylang-ylang.", scents: ["Ylang-Ylang", "Unscented"],
      variants: [{ size: "100 ml", price: 24 }, { size: "200 ml", price: 38 }], badge: "New", stock: 9 },
    { handle: "pandan-sugar-scrub", title: "Pandan Sugar Scrub", type: "Body Scrub", collection: "bath-body", shape: "jar", hue: "#9DB67A", accent: "#2F3B2A",
      tagline: "Muscovado sugar and pandan for soft, smooth skin.", scents: ["Pandan"],
      variants: [{ size: "200 g", price: 20 }, { size: "400 g", price: 32 }], stock: 25 },
    { handle: "ylang-ylang-soy-candle", title: "Ylang-Ylang Soy Candle", type: "Candle", collection: "home-scents", shape: "candle", hue: "#B65C3A", accent: "#F6F1E7",
      tagline: "Hand-poured soy wax, cotton wick, 45-hour burn.", scents: ["Ylang-Ylang", "Calamansi", "Pandan"],
      variants: [{ size: "200 g", price: 26 }, { size: "400 g", price: 42 }], badge: "Best seller", stock: 31 },
    { handle: "linen-room-mist", title: "Sea Breeze Linen & Room Mist", type: "Room Mist", collection: "home-scents", shape: "spray", hue: "#8DB3B0", accent: "#20403E",
      tagline: "A fresh, salty-green mist for linen and rooms.", scents: ["Sea Breeze", "Sampaguita"],
      variants: [{ size: "100 ml", price: 16 }], stock: 0 },
    { handle: "reed-diffuser", title: "Mango Leaf Reed Diffuser", type: "Diffuser", collection: "home-scents", shape: "diffuser", hue: "#C9A24A", accent: "#2F3B2A",
      tagline: "Rattan reeds, three months of gentle fragrance.", scents: ["Mango Leaf"],
      variants: [{ size: "150 ml", price: 34 }], stock: 14 },
    { handle: "island-ritual-gift-set", title: "Island Ritual Gift Set", type: "Gift Set", collection: "gift-sets", shape: "box", hue: "#2F3B2A", accent: "#C9A24A",
      tagline: "Body wash, hand cream and candle in a keepsake box.", scents: ["Calamansi", "Sampaguita"],
      variants: [{ size: "Set of 3", price: 58, compare: 66 }], badge: "Save 12%", stock: 20 },
    { handle: "travel-minis-set", title: "Travel Minis Set", type: "Gift Set", collection: "gift-sets", shape: "box", hue: "#E7B93E", accent: "#2F3B2A",
      tagline: "Four 50 ml favourites in a reusable pouch.", scents: ["Mixed"],
      variants: [{ size: "Set of 4", price: 32 }], stock: 40 },
    { handle: "konjac-sponge", title: "Charcoal Konjac Sponge", type: "Accessory", collection: "bath-body", shape: "sponge", hue: "#3B3B38", accent: "#C9A24A",
      tagline: "Plant-based sponge for gentle daily cleansing.", scents: ["Unscented"],
      variants: [{ size: "1 pc", price: 9 }], stock: 60 }
  ],
  pairs: { "calamansi-body-wash": ["konjac-sponge", "virgin-coconut-body-oil"], default: ["konjac-sponge", "travel-minis-set"] }
};

/* Product art: drawn SVG packshots so the concept needs no stock photography. */
window.productArt = function (p, opts = {}) {
  const bg = opts.bg || "#EFE7D8", h = p.hue, a = p.accent, label = (opts.label || p.title.split(" ")[0]).toUpperCase();
  const lab = (x, y, w, hh, col) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="6" fill="#FBF8F2"/><text x="${x + w / 2}" y="${y + hh / 2 - 4}" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="${col}" letter-spacing="1.5">L&amp;L</text><text x="${x + w / 2}" y="${y + hh / 2 + 12}" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" font-weight="700" fill="${col}" letter-spacing="1.2"${label.length > 8 ? ` textLength="${w - 12}" lengthAdjust="spacingAndGlyphs"` : ""}>${label}</text>`;
  const shapes = {
    bottle: `<rect x="128" y="62" width="44" height="30" rx="6" fill="${a}"/><rect x="104" y="88" width="92" height="190" rx="26" fill="${h}"/>${lab(114, 160, 72, 58, a)}`,
    tube: `<path d="M110 90h80l-8 180h-64z" fill="${h}" stroke="#D8CDB8"/><rect x="128" y="268" width="44" height="22" rx="4" fill="${a}"/>${lab(118, 140, 64, 58, a)}`,
    dropper: `<rect x="138" y="52" width="24" height="34" rx="10" fill="${a}"/><rect x="132" y="84" width="36" height="16" rx="3" fill="#2B2B28"/><rect x="110" y="98" width="80" height="176" rx="18" fill="${h}" opacity=".95"/>${lab(118, 160, 64, 58, a)}`,
    jar: `<rect x="92" y="150" width="116" height="20" rx="6" fill="${a}"/><rect x="88" y="168" width="124" height="104" rx="22" fill="${h}"/>${lab(118, 192, 64, 58, a)}`,
    candle: `<rect x="96" y="128" width="108" height="146" rx="14" fill="${h}"/><ellipse cx="150" cy="132" rx="50" ry="10" fill="#F3E3C7"/><rect x="148" y="112" width="4" height="18" fill="#2B2B28"/><path d="M150 92c8 10 8 18 0 22-8-4-8-12 0-22z" fill="#E9A23B"/>${lab(118, 178, 64, 58, a)}`,
    spray: `<rect x="132" y="66" width="36" height="16" rx="4" fill="${a}"/><rect x="140" y="56" width="22" height="12" rx="3" fill="${a}"/><rect x="112" y="82" width="76" height="192" rx="20" fill="${h}"/>${lab(118, 158, 64, 58, a)}`,
    diffuser: `<g stroke="#8B6B3E" stroke-width="3"><line x1="150" y1="150" x2="120" y2="54"/><line x1="150" y1="150" x2="150" y2="44"/><line x1="150" y1="150" x2="182" y2="56"/><line x1="150" y1="150" x2="102" y2="74"/><line x1="150" y1="150" x2="198" y2="76"/></g><rect x="134" y="132" width="32" height="20" rx="4" fill="${a}"/><path d="M104 160h92l10 114H94z" fill="${h}"/>${lab(118, 190, 64, 58, a)}`,
    box: `<rect x="74" y="122" width="152" height="150" rx="10" fill="${h}"/><rect x="74" y="122" width="152" height="26" fill="${a}" opacity=".9"/><rect x="142" y="122" width="16" height="150" fill="${a}"/><path d="M150 122c-20-30-46-26-40-8 4 10 26 8 40 8zm0 0c20-30 46-26 40-8-4 10-26 8-40 8z" fill="${a}"/>`,
    sponge: `<ellipse cx="150" cy="210" rx="74" ry="56" fill="${h}"/><ellipse cx="128" cy="196" rx="14" ry="8" fill="#55554F"/><ellipse cx="168" cy="220" rx="10" ry="6" fill="#55554F"/><path d="M150 154c0-26 20-40 20-40" stroke="${a}" stroke-width="4" fill="none"/>`
  };
  return `<svg viewBox="0 0 300 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${p.title} product illustration"><rect width="300" height="320" fill="${bg}"/><ellipse cx="150" cy="284" rx="96" ry="12" fill="#000" opacity=".08"/>${shapes[p.shape]}</svg>`;
};
