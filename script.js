// Listing Lab — intelligent resale copy generator

const form = document.getElementById("listing-form");
const outputSection = document.getElementById("output-section");
const toast = document.getElementById("toast");
const themeToggle = document.getElementById("theme-toggle");
const html = document.documentElement;

const imageInput = document.getElementById("product-image");
const uploadZone = document.getElementById("upload-zone");
const uploadPlaceholder = document.getElementById("upload-placeholder");
const imagePreview = document.getElementById("image-preview");
const removeImageBtn = document.getElementById("remove-image");

function randomPick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function conditionShort(condition) {
  if (condition === "New with tags") return "DS";
  if (condition === "Like new") return "VNDS";
  return condition;
}

// Dark mode
function initTheme() {
  const saved = localStorage.getItem("listing-lab-theme");
  if (saved === "dark" || saved === "light") {
    html.setAttribute("data-theme", saved);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    html.setAttribute("data-theme", "dark");
  }
}

themeToggle.addEventListener("click", function () {
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("listing-lab-theme", next);
});

initTheme();

// Image upload
uploadZone.addEventListener("click", function (e) {
  if (e.target === removeImageBtn) return;
  imageInput.click();
});

uploadZone.addEventListener("dragover", function (e) {
  e.preventDefault();
  uploadZone.classList.add("dragover");
});

uploadZone.addEventListener("dragleave", function () {
  uploadZone.classList.remove("dragover");
});

uploadZone.addEventListener("drop", function (e) {
  e.preventDefault();
  uploadZone.classList.remove("dragover");
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith("image/")) {
    showImagePreview(file);
  }
});

imageInput.addEventListener("change", function () {
  const file = imageInput.files[0];
  if (file) showImagePreview(file);
});

removeImageBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  clearImagePreview();
});

function showImagePreview(file) {
  const reader = new FileReader();
  reader.onload = function () {
    imagePreview.src = reader.result;
    imagePreview.classList.remove("hidden");
    uploadPlaceholder.classList.add("hidden");
    removeImageBtn.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
}

function clearImagePreview() {
  imageInput.value = "";
  imagePreview.src = "";
  imagePreview.classList.add("hidden");
  uploadPlaceholder.classList.remove("hidden");
  removeImageBtn.classList.add("hidden");
}

// Copy buttons
document.querySelectorAll(".btn-copy").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const targetId = btn.getAttribute("data-copy-target");
    const el = document.getElementById(targetId);
    if (!el) return;
    copyText(el.textContent, btn);
  });
});

function copyText(text, btn) {
  navigator.clipboard.writeText(text).then(function () {
    showToast();
    if (btn) {
      const original = btn.textContent;
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(function () {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1600);
    }
  });
}

function showToast() {
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(function () {
    toast.classList.add("hidden");
  }, 2000);
}

// ——— Model / Piece Finder ———
const brandInput = document.getElementById("brand");
const modelInput = document.getElementById("model");
const modelDatalist = document.getElementById("model-suggestions");

const BRAND_MODEL_SUGGESTIONS = {
  balenciaga: ["Track", "Triple S", "Runner", "Defender", "Speed Trainer"],
  nike: ["Dunk Low", "Air Force 1", "Jordan 4", "Jordan 1", "Vomero"],
  "chrome hearts": ["Zip Hoodie", "Horseshoe Tee", "Mesh Shorts"],
  "who decides war": ["Flare Denim", "Distressed Denim", "Graphic Hoodie"],
  vale: ["Pink Hoodie", "Graphic Hoodie", "Distressed Denim"],
  valabasas: ["Pink Hoodie", "Graphic Hoodie", "Distressed Denim"],
};

function genericModelsForItemType(itemType, tier) {
  const hypeBank = {
    Hoodie: ["Graphic Hoodie", "Embroidered Hoodie", "Logo Hoodie"],
    "T-Shirt": ["Graphic Tee", "Logo Tee", "Print T-Shirt"],
    Jeans: ["Distressed Denim", "Washed Jeans", "Straight Denim"],
    Jacket: ["Coach Jacket", "Bomber Jacket", "Track Jacket"],
    Sneakers: ["Runner Sneaker", "Low-Top Sneaker", "Classic Sneaker"],
    Cap: ["Logo Cap", "Dad Cap", "Bucket Cap"],
    Shorts: ["Everyday Shorts", "Relaxed Shorts", "Logo Shorts"],
    Pants: ["Relaxed Pants", "Straight Pants", "Tapered Pants"],
    Crewneck: ["Crewneck Sweatshirt", "Logo Crewneck", "Embroidered Crewneck"],
    Other: ["Logo Piece", "Signature Piece", "Statement Piece"],
  };
  const luxuryBank = {
    Hoodie: ["Zip Hoodie", "Logo Hoodie", "Designer Hoodie"],
    "T-Shirt": ["Logo T-Shirt", "Graphic Tee", "Designer Tee"],
    Jeans: ["Denim Jeans", "Tailored Jeans", "Washed Denim"],
    Jacket: ["Designer Jacket", "Outerwear Jacket", "Luxury Bomber"],
    Sneakers: ["Designer Sneaker", "Luxury Runner", "Archive Sneaker"],
    Cap: ["Designer Cap", "Logo Cap", "Luxury Hat"],
    Shorts: ["Designer Shorts", "Embroidered Shorts", "Signature Shorts"],
    Pants: ["Designer Pants", "Tailored Pants", "Luxury Trousers"],
    Crewneck: ["Designer Crewneck", "Luxury Sweatshirt", "Signature Crewneck"],
    Other: ["Designer Piece", "Luxury Statement Piece", "Archive Find"],
  };

  const bank = tier === "luxury" ? luxuryBank : hypeBank;
  return bank[itemType] || bank.Other;
}

function setModelSuggestions(suggestions) {
  modelDatalist.innerHTML = "";
  suggestions.forEach(function (value) {
    const opt = document.createElement("option");
    opt.value = value;
    modelDatalist.appendChild(opt);
  });
}

function updateModelSuggestions() {
  const brandRaw = brandInput.value.trim();
  const currentModel = modelInput.value.trim();
  const brandInfo = classifyBrand(brandRaw);

  let suggestions = [];
  if (brandInfo.canonical && BRAND_MODEL_SUGGESTIONS[brandInfo.canonical]) {
    suggestions = BRAND_MODEL_SUGGESTIONS[brandInfo.canonical];
  } else if (brandInfo.tier && brandInfo.tier !== "unknown") {
    suggestions = genericModelsForItemType(
      document.getElementById("item-type").value,
      brandInfo.tier
    );
  }

  setModelSuggestions(suggestions);

  // Beginner-friendly: if the user hasn't typed a model yet, auto-fill with the first suggestion.
  if (!currentModel && suggestions.length > 0) {
    modelInput.value = suggestions[0];
  }
}

// Update suggestions as the user types the brand.
brandInput.addEventListener("input", updateModelSuggestions);
brandInput.addEventListener("change", updateModelSuggestions);
updateModelSuggestions();

// Brand intelligence
function normalizeBrand(brand) {
  const safe = String(brand || "");
  // Remove diacritics (e.g. ü -> u) then normalize to letters/numbers/spaces.
  const noDiacritics = safe.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return noDiacritics
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ");
}

const BRAND_TIERS = {
  // Luxury designer
  luxury: [
    "balenciaga",
    "chrome hearts",
    "rick owens",
    "louis vuitton",
    "lv",
    "dior",
    "gucci",
    "prada",
  ],
  // High-end streetwear / archive
  highEnd: [
    "who decides war",
    "gallery dept",
    "warren lotas",
    "fear of god",
    "saint michael",
    "amiri",
  ],
  // Hype streetwear
  hype: [
    "supreme",
    "denim tears",
    "sp5der",
    "hellstar",
    "bape",
    "a bathing ape",
    "offwhite",
    "off white",
  ],
  // Emerging streetwear
  emerging: [
    "vale",
    "valabasas",
    "represent",
    "fear of god essentials",
    "essentials",
    "ksubi",
  ],
  // Standard staples
  standard: [
    "nike",
    "adidas",
    "jordan",
    "new balance",
    "nb",
    "carhartt",
    "carhartt wip",
  ],
};

const BRAND_ALIASES = {
  // Aliases → canonical names
  wdw: "who decides war",
  "who decides war": "who decides war",
  "g dept": "gallery dept",
  gallery: "gallery dept",
  "gallery dept": "gallery dept",
  ch: "chrome hearts",
  "chrome hearts": "chrome hearts",
  fog: "fear of god",
  essentials: "fear of god essentials",
  "fear of god essentials": "fear of god essentials",
  vale: "vale",
  valabasas: "valabasas",
};

function classifyBrand(rawBrand) {
  const cleaned = normalizeBrand(rawBrand || "");
  if (!cleaned) {
    return { tier: "unknown", canonical: null, source: "none" };
  }

  const aliasCanonical = BRAND_ALIASES[cleaned];
  if (aliasCanonical) {
    return { tier: getTierForCanonical(aliasCanonical), canonical: aliasCanonical, source: "alias" };
  }

  // direct or partial matches against canonical names
  for (const tier in BRAND_TIERS) {
    const names = BRAND_TIERS[tier];
    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      const normName = normalizeBrand(name);
      if (cleaned === normName || cleaned.includes(normName) || normName.includes(cleaned)) {
        return { tier: tier, canonical: normName, source: "fuzzy" };
      }
    }
  }

  return { tier: "unknown", canonical: null, source: "unknown" };
}

function getTierForCanonical(canonical) {
  const target = normalizeBrand(canonical);
  for (const tier in BRAND_TIERS) {
    if (BRAND_TIERS[tier].some(function (n) { return normalizeBrand(n) === target; })) {
      return tier;
    }
  }
  return "unknown";
}

// Pricing engine
const BASE_PRICES = {
  // Shirt / tee
  "T-Shirt": {
    luxury: [180, 500],
    highEnd: [100, 275],
    hype: [60, 180],
    emerging: [40, 110],
    standard: [20, 70],
    unknown: [18, 65],
  },
  // Hoodies
  Hoodie: {
    luxury: [350, 900],
    highEnd: [180, 450],
    hype: [120, 350],
    emerging: [70, 180],
    standard: [35, 120],
    unknown: [30, 95],
  },
  // Crewnecks / sweaters (approximate between hoodie and tee)
  Crewneck: {
    luxury: [220, 650],
    highEnd: [140, 380],
    hype: [90, 260],
    emerging: [60, 150],
    standard: [30, 100],
    unknown: [26, 85],
  },
  // Jeans / pants
  Jeans: {
    luxury: [300, 900],
    highEnd: [180, 600],
    hype: [100, 300],
    emerging: [80, 220],
    standard: [35, 120],
    unknown: [30, 100],
  },
  Pants: {
    luxury: [300, 900],
    highEnd: [180, 600],
    hype: [100, 300],
    emerging: [80, 220],
    standard: [35, 120],
    unknown: [30, 100],
  },
  // Jackets / outerwear
  Jacket: {
    luxury: [600, 2000],
    highEnd: [250, 800],
    hype: [180, 550],
    emerging: [100, 300],
    standard: [60, 180],
    unknown: [55, 170],
  },
  // Sneakers
  Sneakers: {
    luxury: [250, 900],
    highEnd: [180, 650],
    hype: [150, 550],
    emerging: [90, 260],
    standard: [50, 180],
    unknown: [45, 160],
  },
  // Caps / hats
  Cap: {
    luxury: [120, 380],
    highEnd: [80, 260],
    hype: [65, 220],
    emerging: [45, 160],
    standard: [24, 65],
    unknown: [20, 55],
  },
  // Shorts
  Shorts: {
    luxury: [150, 420],
    highEnd: [110, 260],
    hype: [75, 190],
    emerging: [60, 180],
    standard: [26, 70],
    unknown: [22, 60],
  },
  // Fallback
  Other: {
    luxury: [150, 420],
    highEnd: [120, 340],
    hype: [60, 200],
    emerging: [55, 180],
    standard: [28, 80],
    unknown: [24, 70],
  },
};

// Condition ranges: [lowFactor, highFactor]
const CONDITION_MULT = {
  "New with tags": [1.15, 1.35],   // DS
  "Like new": [1.05, 1.15],       // VNDS / excellent
  Good: [0.95, 1.05],             // base
  Fair: [0.55, 0.8],              // used / flawed
};

// Sales mode focus (used when picking quick / fair / premium inside the range)
const MODE_OFFSET = {
  "Quick Sale": 0.25,     // skewed closer to low
  "Market Price": 0.5,    // center
  "Premium Flip": 0.75,   // closer to high
};

// Platform multipliers — affect overall range slightly
const PLATFORM_FACTOR = {
  Depop: 0.96,      // slightly lower expectations
  Grailed: 1.05,    // supports higher pricing
  eBay: 1.05,       // fees but big audience
  Instagram: 1.0,   // more negotiation
};

function suggestPrice(brand, itemType, condition, brandTier, salesMode, platform) {
  const tier = brandTier || "unknown";
  const ranges = BASE_PRICES[itemType] || BASE_PRICES.Other;
  const baseRange = ranges[tier] || ranges.standard || ranges.unknown;
  const condRange = CONDITION_MULT[condition] || CONDITION_MULT.Good;
  const platformFactor = PLATFORM_FACTOR[platform] || 1.0;

  let low = baseRange[0] * condRange[0] * platformFactor;
  let high = baseRange[1] * condRange[1] * platformFactor;
  if (high < low) {
    const tmp = low;
    low = high;
    high = tmp;
  }
  low = Math.round(low);
  high = Math.round(high);

  const quick = Math.round(low + (high - low) * 0.2);
  const fair = Math.round(low + (high - low) * 0.5);
  const premium = Math.round(low + (high - low) * 0.85);

  const tierLabel =
    tier === "luxury"
      ? "luxury designer"
      : tier === "highEnd"
        ? "high-end streetwear / archive"
        : tier === "hype"
          ? "hype streetwear"
          : tier === "emerging"
            ? "emerging streetwear"
            : tier === "standard"
              ? "standard staple brand"
              : "general / not in curated hype list";

  const conditionText =
    condition === "New with tags"
      ? "deadstock / with tags"
      : condition === "Like new"
        ? "very lightly worn"
        : condition === "Good"
          ? "used but solid"
          : "used with visible wear";

  const platformNote =
    platform === "Grailed"
      ? "Grailed buyers often accept stronger asks on good pieces."
      : platform === "eBay"
        ? "eBay has big reach but factor in fees and offer history."
        : platform === "Depop"
          ? "Depop tends to move better when pricing is closer to the lower/mid range."
          : "Instagram has room for negotiation via DM.";

  const selectedTarget =
    salesMode === "Quick Sale" ? quick : salesMode === "Premium Flip" ? premium : fair;

  return {
    low: low,
    high: high,
    quick: quick,
    fair: fair,
    premium: premium,
    display: "$" + low + " – $" + high + " USD",
    note:
      "Range based on " +
      tierLabel +
      ", " +
      conditionText +
      ", " +
      itemType.toLowerCase() +
      " and " +
      platform +
      " behavior. Always check sold comps before posting. " +
      platformNote +
      " Selected mode: " +
      salesMode +
      ". Aim around $" +
      selectedTarget +
      " for the fastest/most realistic outcome.",
  };
}

function itemTypeSuffix(itemType) {
  // Used for title/caption when the model doesn’t already include the item type.
  if (itemType === "Sneakers") return "Sneaker";
  if (itemType === "T-Shirt") return "T-Shirt";
  if (itemType === "Jeans") return "Jeans";
  if (itemType === "Crewneck") return "Crewneck";
  if (itemType === "Cap") return "Cap";
  if (itemType === "Shorts") return "Shorts";
  if (itemType === "Pants") return "Pants";
  if (itemType === "Hoodie") return "Hoodie";
  if (itemType === "Jacket") return "Jacket";
  return itemType;
}

function modelIncludesItemType(model, itemType) {
  const m = (model || "").toLowerCase();
  if (itemType === "Hoodie") return m.includes("hoodie");
  if (itemType === "T-Shirt") return m.includes("tee") || m.includes("t-shirt") || m.includes("t shirt") || m.includes("tshirt");
  if (itemType === "Jeans") return m.includes("denim") || m.includes("jeans");
  if (itemType === "Pants") return m.includes("pants") || m.includes("trouser") || m.includes("denim");
  if (itemType === "Sneakers") return m.includes("sneaker") || m.includes("shoe");
  if (itemType === "Jacket") return m.includes("jacket") || m.includes("bomber") || m.includes("coat");
  if (itemType === "Cap") return m.includes("cap") || m.includes("hat");
  if (itemType === "Shorts") return m.includes("short");
  if (itemType === "Crewneck") return m.includes("crewneck") || m.includes("sweatshirt") || m.includes("sweater");
  return false;
}

function buildTitle(input) {
  const pieceSuffix = modelIncludesItemType(input.model, input.itemType)
    ? ""
    : " " + itemTypeSuffix(input.itemType);

  // Keep the model wording exactly as the user selected it.
  const piece = input.model + pieceSuffix;
  return (
    input.brand +
    " " +
    piece +
    " - Size " +
    input.size +
    " (" +
    conditionShort(input.condition) +
    ")"
  );
}

function buildDescription(input) {
  const pieceSuffix = modelIncludesItemType(input.model, input.itemType)
    ? ""
    : " " + itemTypeSuffix(input.itemType);
  const piece = input.model + pieceSuffix;

  const conditionLine = input.condition === "New with tags"
    ? "New with tags. Unworn."
    : input.condition === "Like new"
      ? "Clean overall condition. Worn lightly."
      : input.condition === "Good"
        ? "Clean overall condition with normal wear. No major flaws."
        : "Used condition with visible wear. Priced accordingly.";

  const modeLine = input.salesMode === "Quick Sale"
    ? "Priced to sell."
    : input.salesMode === "Premium Flip"
      ? "Firm ask based on comps."
      : "Priced based on recent comps.";

  const platformLine = input.platform === "Grailed"
    ? "Grailed offers welcome."
    : input.platform === "Depop"
      ? "Open to reasonable offers."
      : input.platform === "eBay"
        ? "Ships tracked."
        : "DM for purchase.";

  return [
    input.brand + " " + piece + ". Size " + input.size + ".",
    conditionLine,
    modeLine,
    platformLine,
  ].join("\n");
}

function buildInstagramCaption(input, priceResult) {
  const pieceSuffix = modelIncludesItemType(input.model, input.itemType)
    ? ""
    : " " + itemTypeSuffix(input.itemType);
  const piece = input.model + pieceSuffix;

  const offerLine = input.salesMode === "Premium Flip"
    ? "Low offers ignored."
    : "Open to reasonable offers.";

  return [
    input.brand + " " + piece + ".",
    "Size " + input.size + ". " + input.condition + ".",
    "Range: " + priceResult.display + ".",
    offerLine,
    "DM if interested.",
  ].join("\n");
}

function buildDmPitch(input, priceResult) {
  const pieceSuffix = modelIncludesItemType(input.model, input.itemType)
    ? ""
    : " " + itemTypeSuffix(input.itemType);
  const piece = input.model + pieceSuffix;

  const modeLine = input.salesMode === "Quick Sale"
    ? "Can do the quick-sale price if payment is ready."
    : input.salesMode === "Premium Flip"
      ? "Price is near top of market based on condition."
      : "Asking around market based on recent comps.";

  return [
    "Still available.",
    input.brand + " " + piece + ", size " + input.size + ".",
    "Condition: " + input.condition + ".",
    "Range: " + priceResult.display + ".",
    modeLine,
    "Can send more photos and measurements.",
  ].join("\n");
}

function getPlatformOutput(input, priceResult) {
  if (input.platform === "Depop") {
    return {
      title: buildTitle(input),
      description: buildDescription(input) + "\n\nDepop note: Open to bundles. No swaps.",
      caption: buildInstagramCaption(input, priceResult),
      dm: buildDmPitch(input, priceResult),
    };
  }
  if (input.platform === "Grailed") {
    return {
      title: buildTitle(input),
      description: buildDescription(input) + "\n\nGrailed note: Offer respectfully. Lowball offers ignored.",
      caption: buildInstagramCaption(input, priceResult),
      dm: buildDmPitch(input, priceResult) + "\n\nGrailed flow preferred for secure checkout.",
    };
  }
  if (input.platform === "eBay") {
    return {
      title: buildTitle(input),
      description: buildDescription(input) + "\n\neBay note: Item ships tracked and packaged safely.",
      caption: buildInstagramCaption(input, priceResult),
      dm: buildDmPitch(input, priceResult) + "\n\neBay purchase flow available if needed.",
    };
  }
  return {
    title: buildTitle(input),
    description: buildDescription(input),
    caption: buildInstagramCaption(input, priceResult),
    dm: buildDmPitch(input, priceResult),
  };
}

// Form submit
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const input = {
    // Brand is a free-typing text input (datalist suggestions are optional)
    brand: document.getElementById("brand").value.trim(),
    itemType: document.getElementById("item-type").value,
    model: document.getElementById("model").value.trim(),
    size: document.getElementById("size").value.trim(),
    condition: document.getElementById("condition").value,
    platform: document.getElementById("platform").value,
    salesMode: document.getElementById("sales-mode").value,
  };

  const brandInfo = classifyBrand(input.brand);
  input.brandTier = brandInfo.tier;
  const priceResult = suggestPrice(
    input.brand,
    input.itemType,
    input.condition,
    input.brandTier,
    input.salesMode,
    input.platform
  );
  const outputs = getPlatformOutput(input, priceResult);

  document.getElementById("output-title").textContent = outputs.title;
  document.getElementById("output-brand-tier").textContent =
    brandInfo.tier === "luxury"
      ? "Brand tier: Luxury designer" + (brandInfo.canonical ? " (" + brandInfo.canonical + ")" : "")
      : brandInfo.tier === "highEnd"
        ? "Brand tier: High-end streetwear / archive" + (brandInfo.canonical ? " (" + brandInfo.canonical + ")" : "")
      : brandInfo.tier === "hype"
        ? "Brand tier: Hype streetwear" + (brandInfo.canonical ? " (" + brandInfo.canonical + ")" : "")
        : brandInfo.tier === "emerging"
          ? "Brand tier: Emerging streetwear" + (brandInfo.canonical ? " (" + brandInfo.canonical + ")" : "")
          : brandInfo.tier === "standard"
            ? "Brand tier: Standard / staple brand"
            : "Brand tier: General — treated as a clean everyday piece";
  document.getElementById("output-description").textContent = outputs.description;
  document.getElementById("output-price").textContent = priceResult.display;
  document.getElementById("price-quick").textContent = "Quick sale target: $" + priceResult.quick + " USD";
  document.getElementById("price-fair").textContent = "Fair market target: $" + priceResult.fair + " USD";
  document.getElementById("price-premium").textContent = "Premium ask: $" + priceResult.premium + " USD";
  document.getElementById("price-note").textContent = priceResult.note;
  document.getElementById("output-caption").textContent = outputs.caption;
  document.getElementById("output-dm").textContent = outputs.dm;

  outputSection.classList.remove("hidden");
  outputSection.scrollIntoView({ behavior: "smooth", block: "start" });
});
